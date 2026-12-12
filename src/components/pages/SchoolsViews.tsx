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
import { Badge } from '@/components/ui/Badge'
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
        <Container size="lg" className="py-12 space-y-24">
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
                <p className="rounded-xl border border-border bg-surface p-4 text-xs text-secondary max-w-3xl mx-auto text-center">
                    {EN_SCHOOLS_HUB.courtesyNotice}
                </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-border py-12">
                {highlights.map((item, idx) => (
                    <div
                        key={item.value}
                        className={`text-center space-y-2 ${idx === 1 ? 'border-x border-border/60 px-8' : ''}`}
                    >
                        <div className="text-3xl font-black text-foreground uppercase tracking-tighter">{item.value}</div>
                        <p className="text-sm text-secondary font-black uppercase tracking-widest opacity-40">{item.label}</p>
                    </div>
                ))}
            </div>

            <section id="materiali" className="space-y-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-3 text-left">
                        <h2 className="text-3xl font-display font-black text-foreground tracking-tight uppercase tracking-tighter">
                            {isEn ? EN_SCHOOLS_HUB.materialsTitle : 'Materiali pronti'}
                        </h2>
                        <p className="text-lg text-secondary font-medium max-w-xl">
                            {isEn
                                ? EN_SCHOOLS_HUB.materialsIntro
                                : 'Dieci piani di lezione completi: obiettivi, fasi con i tempi, attività, domande, verifica, inclusione, cosa fare se uno studente si confida e messaggio per le famiglie. Ogni piano è stampabile.'}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {TEACHER_PLANS.map((plan) => {
                        const enPlan = isEn ? EN_TEACHER_PLANS[plan.slug] : undefined
                        const enSlug = isEn ? getTeacherPlanEnSlug(plan.slug) : undefined
                        const href =
                            isEn && enSlug
                                ? `${STATIC_ROUTES.schools.en}lesson-plans/${enSlug}/`
                                : `/scuole/piani/${plan.slug}/`
                        const title = enPlan ? enPlan.title : plan.title

                        return (
                            <Card
                                key={plan.slug}
                                className="p-8 border-2 border-border bg-surface flex flex-col hover:shadow-2xl transition-all rounded-[3rem] group"
                            >
                                <div className="space-y-6 flex-1 text-left">
                                    <div className="flex justify-between items-start gap-3">
                                        <Badge
                                            variant="secondary"
                                            className="bg-primary/5 text-primary border-primary/10 uppercase tracking-widest text-[10px] font-black"
                                        >
                                            {enPlan ? enPlan.type : plan.type}
                                        </Badge>
                                        <span className="text-xs font-bold text-secondary flex items-center gap-1 shrink-0">
                                            <Clock className="w-3 h-3" aria-hidden="true" /> {plan.duration}{' '}
                                            {isEn ? EN_SCHOOLS_HUB.minutesUnit : 'min'}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-display font-black text-foreground leading-tight group-hover:text-primary transition-colors tracking-tight">
                                        {title}
                                    </h3>
                                    <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                                        {enPlan ? enPlan.target : plan.target}
                                    </p>
                                    <ul className="space-y-4 pt-2 m-0 p-0 list-none">
                                        {(enPlan ? enPlan.objectives : plan.objectives).map((obj, j) => (
                                            <li key={j} className="flex gap-3 text-sm text-secondary leading-relaxed font-medium">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" /> {obj}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="pt-10">
                                    <Button
                                        asChild
                                        variant="outline"
                                        className="w-full rounded-xl font-black uppercase tracking-widest h-12 border-border group-hover:border-primary/30"
                                    >
                                        <Link href={href}>
                                            {isEn ? EN_SCHOOLS_HUB.openPlanCta : 'Apri il piano completo'}{' '}
                                            <span className="sr-only">: {title}</span>
                                        </Link>
                                    </Button>
                                </div>
                            </Card>
                        )
                    })}
                </div>
            </section>

            <section className="bg-surface border-2 border-border rounded-[4rem] p-10 md:p-20 space-y-16 relative overflow-hidden shadow-sm">
                <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none">
                    <FileText size={400} />
                </div>

                <div className="text-center space-y-4 relative z-10">
                    <h2 className="text-4xl font-display font-black text-foreground tracking-tight uppercase tracking-tighter">
                        {isEn ? EN_SCHOOLS_HUB.protocolsTitle : 'Protocolli'}
                    </h2>
                    <p className="text-lg text-secondary max-w-2xl mx-auto font-medium">
                        {isEn
                            ? EN_SCHOOLS_HUB.protocolsIntro
                            : 'Risorse strutturate per gestire casi critici e dinamiche digitali in classe.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10 max-w-5xl mx-auto">
                    {(isEn ? EN_TEACHER_TOOLS : IT_TEACHER_TOOLS).map((item, i) => {
                        const Icon = TOOL_ICONS[i] ?? FileText
                        const resolvedEn = isEn ? resolvePathForLocale(item.link, 'en') : { href: item.link, isItalianFallback: false }

                        const inner = (
                            <div className="p-8 bg-background rounded-[2.5rem] border-2 border-border hover:border-primary/40 space-y-6 transition-all group-hover:shadow-2xl group-hover:-translate-y-1 h-full flex flex-col text-left">
                                <div className="w-14 h-14 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 shadow-lg shadow-primary/20">
                                    <Icon className="w-7 h-7" strokeWidth={2.5} />
                                </div>
                                <div className="space-y-2 flex-1">
                                    <h4 className="text-2xl font-display font-black text-foreground group-hover:text-primary transition-colors tracking-tight flex flex-wrap items-center gap-2">
                                        <span>{item.title}</span>
                                        {isEn && resolvedEn.isItalianFallback && (
                                            <span
                                                aria-hidden="true"
                                                className="inline-flex items-center rounded border border-border bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted"
                                            >
                                                IT
                                            </span>
                                        )}
                                    </h4>
                                    <p className="text-base text-secondary leading-relaxed font-medium">{item.desc}</p>
                                </div>
                                <div className="pt-4 flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                                    {isEn ? EN_SCHOOLS_HUB.seeResourceCta : 'Vedi Risorsa'}{' '}
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                                </div>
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

            <section className="text-center space-y-10 max-w-3xl mx-auto pb-12">
                <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner border border-emerald-100">
                    <Printer size={40} />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl md:text-5xl font-display font-black text-foreground tracking-tight leading-tight">
                        {isEn ? EN_SCHOOLS_HUB.printTitle : 'Ottimizzato per la stampa'}
                    </h2>
                    <p className="text-xl text-secondary leading-relaxed font-medium">
                        {isEn
                            ? EN_SCHOOLS_HUB.printBody
                            : 'Ogni guida e checklist è pronta per essere stampata in bianco e nero (Ctrl+P) in formato leggibile. Ideale per aule senza connessione o da consegnare alle famiglie.'}
                    </p>
                </div>
            </section>
        </Container>
    )
}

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
        <Container size="md" className="py-12 space-y-14 text-left">
            <JsonLd data={faq} />
            <JsonLd data={breadcrumb} />
            <nav aria-label={isEn ? 'Breadcrumb' : 'Percorso'} className="print:hidden">
                <Link
                    href={isEn ? STATIC_ROUTES.schools.en : '/scuole/'}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />{' '}
                    {isEn ? EN_PARENTS_GUIDE.backToHub : 'Hub scuole e famiglie'}
                </Link>
            </nav>

            <header className="space-y-5">
                <p className="text-sm font-medium text-primary">
                    {isEn ? EN_PARENTS_GUIDE.badge : 'Per genitori e familiari'}
                </p>
                <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-tight">
                    {isEn ? EN_PARENTS_GUIDE.title : 'Figli e vita digitale: una bussola per genitori'}
                </h1>
                <p className="text-lg text-secondary leading-relaxed">
                    {isEn
                        ? EN_PARENTS_GUIDE.intro
                        : 'Non serve essere esperti di tecnologia. Servono poche regole chiare, le impostazioni giuste e, soprattutto, essere la persona a cui tuo figlio o tua figlia si rivolge quando qualcosa va storto. Qui trovi cosa fare per età e cosa fare subito nelle situazioni più difficili.'}
                </p>
                {isEn && (
                    <p className="rounded-xl border border-border bg-surface p-3 text-xs text-secondary">
                        {EN_PARENTS_GUIDE.courtesyNotice}
                    </p>
                )}
                <nav aria-label={isEn ? 'On this page' : 'In questa pagina'} className="flex flex-wrap gap-2 text-sm print:hidden">
                    {ageGuides.map((g) => (
                        <a key={g.id} href={`#${g.id}`} className="rounded-full border border-border bg-surface px-3 py-1.5 font-semibold hover:border-primary">
                            {g.age}
                        </a>
                    ))}
                    <a href="#se-succede" className="rounded-full border border-border bg-surface px-3 py-1.5 font-semibold hover:border-primary">
                        {isEn ? EN_PARENTS_GUIDE.quickNav.ifItHappens : 'Se succede'}
                    </a>
                    <a href="#scuola" className="rounded-full border border-border bg-surface px-3 py-1.5 font-semibold hover:border-primary">
                        {isEn ? EN_PARENTS_GUIDE.quickNav.schoolAdmin : 'Pratiche scolastiche'}
                    </a>
                    <a href="#contatti" className="rounded-full border border-border bg-surface px-3 py-1.5 font-semibold hover:border-primary">
                        {isEn ? EN_PARENTS_GUIDE.quickNav.contacts : 'Contatti utili'}
                    </a>
                </nav>
                <PrintButton label={isEn ? EN_PARENTS_GUIDE.printLabel : 'Stampa la guida'} />
            </header>

            {ageGuides.map((g) => (
                <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="space-y-6 scroll-mt-24 break-inside-avoid">
                    <div className="space-y-2">
                        <p className="text-sm font-semibold text-primary">{g.age}</p>
                        <h2 id={`${g.id}-title`} className="text-3xl font-display font-semibold">
                            {g.title}
                        </h2>
                        <p className="text-secondary leading-relaxed">{g.intro}</p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 print:grid-cols-1">
                        <div className="space-y-3 rounded-2xl border border-border bg-surface p-5">
                            <h3 className="flex items-center gap-2 text-lg font-semibold">
                                <Heart className="h-5 w-5 text-primary" aria-hidden="true" />{' '}
                                {isEn ? EN_PARENTS_GUIDE.cardHeadings.priorities : 'Le priorità'}
                            </h3>
                            <List items={g.priorities} />
                        </div>
                        <div className="space-y-3 rounded-2xl border border-border bg-surface p-5">
                            <h3 className="flex items-center gap-2 text-lg font-semibold">
                                <Settings className="h-5 w-5 text-primary" aria-hidden="true" />{' '}
                                {isEn ? EN_PARENTS_GUIDE.cardHeadings.settings : 'Impostazioni da fare insieme'}
                            </h3>
                            <List items={g.settings} />
                        </div>
                        <div className="space-y-3 rounded-2xl border border-border bg-surface p-5">
                            <h3 className="flex items-center gap-2 text-lg font-semibold">
                                <MessageCircle className="h-5 w-5 text-primary" aria-hidden="true" />{' '}
                                {isEn ? EN_PARENTS_GUIDE.cardHeadings.conversations : 'Frasi per aprire il dialogo'}
                            </h3>
                            <List items={g.conversations} />
                        </div>
                        <div className="space-y-3 rounded-2xl border border-warning/30 bg-warning-bg p-5">
                            <h3 className="flex items-center gap-2 text-lg font-semibold">
                                <ShieldAlert className="h-5 w-5 text-warning" aria-hidden="true" />{' '}
                                {isEn ? EN_PARENTS_GUIDE.cardHeadings.redFlags : 'Segnali a cui fare attenzione'}
                            </h3>
                            <List items={g.redFlags} />
                        </div>
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold">
                            {isEn ? EN_PARENTS_GUIDE.cardHeadings.deeperGuides : 'Guide per approfondire'}
                        </h3>
                        <LessonRefList refs={g.lessons} locale={locale} />
                    </div>
                </section>
            ))}

            <section id="se-succede" aria-labelledby="se-succede-title" className="space-y-6 scroll-mt-24">
                <h2 id="se-succede-title" className="text-3xl font-display font-semibold">
                    {isEn ? EN_PARENTS_GUIDE.situationsHeading : 'Se succede: cosa fare subito'}
                </h2>
                <p className="text-secondary">
                    {isEn ? EN_PARENTS_GUIDE.emergencyLead : 'In caso di pericolo immediato chiama il'}{' '}
                    <a href="tel:112" className="font-semibold underline">
                        112
                    </a>
                    .
                </p>
                <div className="space-y-6">
                    {situations.map((s) => (
                        <article key={s.id} className="space-y-4 rounded-2xl border border-border bg-surface p-6 break-inside-avoid">
                            <h3 className="text-xl font-semibold">{s.title}</h3>
                            <ol className="m-0 list-decimal space-y-2 pl-5 text-secondary leading-relaxed">
                                {s.firstSteps.map((x, i) => (
                                    <li key={i}>{x}</li>
                                ))}
                            </ol>
                            <div className="rounded-xl border border-danger/20 bg-danger-bg p-4">
                                <p className="m-0 mb-2 text-sm font-bold uppercase tracking-widest text-danger">
                                    {isEn ? EN_PARENTS_GUIDE.dontDoLabel : 'Da evitare'}
                                </p>
                                <List items={s.dontDo} />
                            </div>
                            <LessonRefList refs={s.lessons} locale={locale} />
                        </article>
                    ))}
                </div>
            </section>

            <section id="scuola" aria-labelledby="scuola-title" className="space-y-4 scroll-mt-24">
                <h2 id="scuola-title" className="text-3xl font-display font-semibold">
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
                <h2 id="contatti-title" className="flex items-center gap-2 text-3xl font-display font-semibold">
                    <Phone className="h-6 w-6 text-primary" aria-hidden="true" />{' '}
                    {isEn ? EN_PARENTS_GUIDE.contactsHeading : 'Contatti utili'}
                </h2>
                <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
                    {contacts.map((c) => {
                        const external = c.href.startsWith('http')
                        return (
                            <li key={c.name} className="rounded-2xl border border-border bg-surface p-4">
                                <a
                                    href={c.href}
                                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    className="font-semibold text-foreground hover:text-primary hover:underline"
                                >
                                    {c.name}
                                    {external && (
                                        <span className="sr-only">
                                            {isEn ? ' (opens in a new tab)' : ' (si apre in una nuova scheda)'}
                                        </span>
                                    )}
                                </a>
                                <p className="m-0 mt-1 text-sm text-secondary">{c.detail}</p>
                            </li>
                        )
                    })}
                </ul>
            </section>

            <footer className="border-t border-border pt-6 text-sm text-muted">
                {isEn
                    ? EN_PARENTS_GUIDE.footerText
                    : 'Contenuto informativo e divulgativo, aggiornato al 6 dicembre 2026. Non sostituisce il parere di pediatri, psicologi o forze dell’ordine. In caso di sofferenza psicologica acuta o emergenze, contatta il 112, il Telefono Amico (02 2327 2327) o il numero verde nazionale 199 284 284.'}
            </footer>
        </Container>
    )
}

function PlanSection({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="space-y-4 break-inside-avoid">
            <h2 className="text-2xl font-display font-semibold text-foreground print:text-lg">{title}</h2>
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
        <Container size="md" className="py-12 space-y-12 text-left">
            <JsonLd data={structured} />
            <JsonLd data={breadcrumb} />
            <nav aria-label={isEn ? 'Breadcrumb' : 'Percorso'} className="print:hidden">
                <Link
                    href={isEn ? STATIC_ROUTES.schools.en : '/scuole/'}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />{' '}
                    {isEn ? EN_PLAN_DETAIL_UI.backToAll : 'Tutti i materiali per docenti'}
                </Link>
            </nav>

            <header className="space-y-5">
                <p className="text-sm font-medium text-primary">
                    {isEn ? `${EN_PLAN_DETAIL_UI.planPrefix} · ${type}` : `Piano di lezione · ${plan.type}`}
                </p>
                <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-tight">{title}</h1>
                <p className="text-lg text-secondary leading-relaxed">{summary}</p>
                <ul className="m-0 flex list-none flex-wrap gap-3 p-0 text-sm">
                    <li className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5">
                        <Clock className="h-4 w-4 text-primary" aria-hidden="true" /> {plan.duration}{' '}
                        {isEn ? EN_PLAN_DETAIL_UI.minutesUnit : 'minuti'}
                    </li>
                    <li className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5">
                        <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" /> {target}
                    </li>
                    <li className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5">
                        <Users className="h-4 w-4 text-primary" aria-hidden="true" />{' '}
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
                        <li key={phase.name} className="flex gap-4 rounded-2xl border border-border bg-surface p-4">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground print:bg-transparent print:text-foreground print:border print:border-border">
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

            <section className="space-y-4 rounded-2xl border-2 border-sos-border bg-sos-bg p-6 break-inside-avoid">
                <h2 className="text-2xl font-display font-semibold text-foreground print:text-lg">
                    {isEn ? EN_PLAN_DETAIL_UI.safeguardingHeading : 'Se uno studente si confida'}
                </h2>
                <List items={safeguarding} />
            </section>

            <PlanSection title={isEn ? EN_PLAN_DETAIL_UI.familyMessageHeading : 'Messaggio per le famiglie'}>
                <blockquote className="m-0 rounded-2xl border-l-4 border-primary bg-surface p-5 text-foreground leading-relaxed">
                    {parentMessage}
                </blockquote>
                <p className="text-sm text-muted">
                    {isEn ? EN_PLAN_DETAIL_UI.familyMessageHintBefore : 'Puoi copiarlo nel registro elettronico. Per approfondire, le famiglie trovano la'}{' '}
                    <Link
                        href={isEn ? STATIC_ROUTES.schoolsParents.en : '/scuole/genitori/'}
                        className="font-semibold text-primary hover:underline"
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
                        <LocalizedLink href={plan.moduleLink} locale="en" className="font-semibold text-primary hover:underline">
                            {EN_PLAN_DETAIL_UI.openModuleCta}
                        </LocalizedLink>
                    ) : (
                        <Link href={plan.moduleLink} className="font-semibold text-primary hover:underline">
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
