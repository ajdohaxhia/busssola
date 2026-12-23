import { Book, CheckCircle2, CheckSquare, Globe, ListChecks, ShieldCheck, Smartphone } from 'lucide-react'
import { AiNote } from '@/components/ui/AiNote'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { ChecklistBrowser, type ChecklistItem } from '@/components/reference/ChecklistBrowser'
import { GlossaryBrowser } from '@/components/reference/GlossaryBrowser'
import { SourcesBrowser, type SourceOrganization } from '@/components/reference/SourcesBrowser'
import { JsonLd } from '@/components/seo/JsonLd'
import { ALL_MODULES } from '@/data/modules/index'
import { OFFICIAL_SOURCES } from '@/data/officialSources'
import { IT_GLOSSARY_CATEGORIES, IT_GLOSSARY_TERMS } from '@/data/glossary'
import { getEnglishModuleTranslation } from '@/data/en/modules'
import { EN_CHECKLISTS_PAGE, EN_GLOSSARY_PAGE, EN_SOURCES_PAGE } from '@/data/en/pages/reference'
import type { Locale } from '@/i18n/locales'
import { LESSON_ROUTES, resolvePathForLocale, STATIC_ROUTES } from '@/i18n/routes'
import { getCategoryLabel } from '@/lib/categories'
import { formatDay } from '@/lib/formatDate'
import { glossaryAnchor } from '@/lib/glossary'
import { lessonPath } from '@/lib/lessonPath'
import { displayModuleTitle } from '@/lib/moduleTitle'
import { absoluteUrl, breadcrumbStructuredData } from '@/lib/seo-core'
import type { CategoryID } from '@/types'

/** Dati pronti in fase di build: i componenti `*Browser` ricevono solo ciò che mostrano. */

export function GlossaryPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const path = isEn ? STATIC_ROUTES.glossary.en : '/glossario/'
    const terms = [...(isEn ? EN_GLOSSARY_PAGE.terms : IT_GLOSSARY_TERMS)]
        .sort((a, b) => a.term.localeCompare(b.term, locale))
        .map((t) => ({ ...t, id: glossaryAnchor(t.term) }))

    return (
        <Container size="lg" className="py-8 md:py-12 space-y-10">
            <JsonLd data={breadcrumbStructuredData([{ name: isEn ? 'Glossary' : 'Glossario', path }])} />
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'DefinedTermSet',
                    inLanguage: isEn ? 'en-GB' : 'it-IT',
                    name: isEn ? 'Busssola Civic Glossary' : 'Glossario Civico Busssola',
                    description: isEn
                        ? 'Italian bureaucratic and technical terms explained plainly.'
                        : 'Termini burocratici e tecnici spiegati in modo semplice per i cittadini.',
                    hasDefinedTerm: terms.map((t) => ({
                        '@type': 'DefinedTerm',
                        name: t.term,
                        description: t.def,
                        url: `${absoluteUrl(path)}#${t.id}`,
                    })),
                }}
            />
            <div className="space-y-2">
                <PageHeader
                    badge={isEn ? EN_GLOSSARY_PAGE.badge : 'Dizionario Civico'}
                    icon={Book}
                    title={isEn ? EN_GLOSSARY_PAGE.title : 'Glossario dei termini'}
                    description={
                        isEn
                            ? EN_GLOSSARY_PAGE.description
                            : 'Il gergo burocratico e tecnico spiegato in parole povere. Tutto quello che serve per non perdersi tra sigle e termini complessi.'
                    }
                />
                <AiNote />
            </div>
            <GlossaryBrowser terms={terms} categories={isEn ? EN_GLOSSARY_PAGE.categories : IT_GLOSSARY_CATEGORIES} />
        </Container>
    )
}

/** Gli enti citati nelle guide e nel registro delle fonti, dal più usato. */
function sourceOrganizations(locale: Locale): SourceOrganization[] {
    const isEn = locale === 'en'
    const registry = Object.values(OFFICIAL_SOURCES)
    const lessons = ALL_MODULES.flatMap((m) =>
        m.lessons.filter((l) => l.status === 'published').map((lesson) => ({ moduleId: m.id, lesson })),
    )
    const names = new Set([
        ...lessons.flatMap(({ lesson }) => lesson.sources.map((s) => s.organization)),
        ...registry.map((s) => s.ente),
    ])

    return [...names]
        .filter(Boolean)
        .map((name) => {
            const cited = lessons.flatMap(({ lesson }) => lesson.sources.filter((s) => s.organization === name))
            const registered = registry.filter((s) => s.ente === name)
            const related = lessons.filter(
                ({ lesson }) =>
                    lesson.sources.some((s) => s.organization === name) ||
                    lesson.officialLinksV2?.some((link) => OFFICIAL_SOURCES[link.sourceId]?.ente === name),
            )
            const shown = related.filter(
                ({ moduleId, lesson }) => !isEn || LESSON_ROUTES[`${moduleId}/${lesson.id}`]?.publishedEn,
            )
            const categories = new Set<string>([
                ...cited.flatMap((s) => (s as { category?: CategoryID }).category ?? []),
                ...registered.map((s) => s.category),
            ])

            const lastChecked = cited
                .map((s) => s.lastCheckedAt)
                .filter(Boolean)
                .sort()
                .at(-1)
            return {
                name,
                type: registered[0]?.type ?? (cited[0]?.type === 'official' ? 'servizio ufficiale' : 'ente istituzionale'),
                url: registered[0]?.url ?? cited[0]?.url,
                categories: [...categories].map((c) => getCategoryLabel(c, locale)),
                lessonCount: shown.length,
                lessons: shown.slice(0, 5).map(({ moduleId, lesson }) => ({
                    href: lessonPath(moduleId, lesson),
                    title: isEn ? (getEnglishModuleTranslation(moduleId)?.lessons[lesson.id]?.title ?? lesson.title) : lesson.title,
                })),
                lastChecked: lastChecked && formatDay(lastChecked, locale),
            }
        })
        .sort((a, b) => b.lessonCount - a.lessonCount)
}

const IT_SOURCE_CRITERIA = [
    {
        title: 'Prima le fonti ufficiali',
        desc: 'Partiamo dai portali .gov.it, dai siti degli enti competenti, dai testi di legge e dalle pagine di assistenza ufficiali delle grandi piattaforme.',
    },
    {
        title: 'Indipendenza',
        desc: 'Busssola non riceve finanziamenti da privati. Consigliamo software solo se sono standard di mercato o open-source.',
    },
    {
        title: 'Controllo dei link',
        desc: 'I link esterni vengono controllati periodicamente, perché gli enti spostano spesso le loro pagine.',
    },
    {
        title: 'Nessuna consulenza',
        desc: 'Non diamo pareri legali. Riportiamo i passaggi così come li descrivono gli enti che erogano il servizio.',
    },
]

export function SourcesPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    return (
        <Container size="lg" className="py-8 md:py-12 space-y-10">
            <PageHeader
                badge={isEn ? EN_SOURCES_PAGE.badge : 'Trasparenza e Affidabilità'}
                icon={Globe}
                title={isEn ? EN_SOURCES_PAGE.title : 'Archivio Fonti Ufficiali'}
                description={
                    isEn
                        ? EN_SOURCES_PAGE.description
                        : 'Gli enti e i portali ufficiali da cui partono le nostre guide. Se una guida e la sua fonte non coincidono, ha ragione la fonte.'
                }
            />
            <SourcesBrowser organizations={sourceOrganizations(locale)} />
            <section className="space-y-6 rounded-xl border border-border bg-surface p-5 md:p-6">
                <div className="space-y-2">
                    <h2 className="flex items-center gap-2 text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                        <ShieldCheck className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
                        {isEn ? EN_SOURCES_PAGE.gateHeading : 'Come scegliamo le fonti'}
                    </h2>
                    <p className="max-w-2xl leading-relaxed text-secondary">
                        {isEn
                            ? EN_SOURCES_PAGE.gateSubtitle
                            : 'Prima di fare una domanda, pagare o far passare una scadenza, controlla sempre la pagina ufficiale indicata nella guida.'}
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {(isEn ? EN_SOURCES_PAGE.gateItems : IT_SOURCE_CRITERIA).map((item) => (
                        <div key={item.title} className="space-y-1.5 rounded-lg border border-border bg-background p-4">
                            <h3 className="flex items-center gap-2 font-semibold leading-snug text-foreground">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                                {item.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-secondary">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </Container>
    )
}

const IT_CHECKLIST_CATEGORIES = [
    { id: 'all', label: 'Tutte' },
    { id: 'emergenze', label: 'Emergenze' },
    { id: 'sicurezza', label: 'Sicurezza Account' },
    { id: 'soldi', label: 'Banca e Soldi' },
    { id: 'documenti', label: 'Documenti' },
    { id: 'lavoro', label: 'Lavoro' },
    { id: 'scuola', label: 'Scuola' },
    { id: 'famiglia', label: 'Famiglia' },
    { id: 'casa', label: 'Casa' },
    { id: 'bonus', label: 'Bonus / ISEE' },
    { id: 'giustizia', label: 'Giustizia' },
    { id: 'disabilita', label: 'Disabilità' },
]

const IT_CHECKLIST_REASONS = [
    {
        title: 'Ottimizzate Mobile',
        desc: 'Progettate per essere usate dal telefono mentre sei in coda o in emergenza.',
    },
    {
        title: 'Prese dalle guide',
        desc: 'Ogni lista viene da una guida di Busssola, che indica le fonti ufficiali da cui è stata preparata.',
    },
    {
        title: 'Azioni Reali',
        desc: "Ogni punto è un'azione concreta che puoi spuntare subito.",
    },
]

function checklistItems(locale: Locale): ChecklistItem[] {
    const isEn = locale === 'en'
    return ALL_MODULES.flatMap((m) => {
        const enModule = isEn ? getEnglishModuleTranslation(m.id) : undefined
        if (isEn && !enModule) return []
        return m.lessons
            .filter((l) => l.status === 'published' && (!isEn || LESSON_ROUTES[`${m.id}/${l.id}`]?.publishedEn))
            .flatMap((l) => {
                const text = isEn ? enModule?.lessons[l.id] : l
                if (!text?.checklist?.length) return []
                return {
                    id: l.id,
                    href: lessonPath(m.id, l),
                    title: text.title,
                    moduleTitle: enModule?.title ?? displayModuleTitle(m.title),
                    category: l.category,
                    categoryLabel: getCategoryLabel(l.category, locale),
                    items: text.checklist,
                }
            })
    })
}

export function ChecklistsPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const checklists = checklistItems(locale)
    const reasons = isEn ? EN_CHECKLISTS_PAGE.whyCards : IT_CHECKLIST_REASONS

    return (
        <Container size="lg" className="py-8 md:py-12 space-y-10">
            <JsonLd
                data={breadcrumbStructuredData([
                    { name: isEn ? 'Checklists' : 'Checklist', path: isEn ? STATIC_ROUTES.checklists.en : '/checklist/' },
                ])}
            />
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'ItemList',
                    inLanguage: isEn ? 'en-GB' : 'it-IT',
                    name: isEn ? 'Busssola Operational Checklists' : 'Checklist Operative Busssola',
                    description: isEn
                        ? 'Actionable checklists for Italian civic procedures and digital safety.'
                        : 'Raccolta di checklist per procedure burocratiche e sicurezza digitale.',
                    itemListElement: checklists.map((c, i) => ({
                        '@type': 'ListItem',
                        position: i + 1,
                        name: c.title,
                        url: absoluteUrl(resolvePathForLocale(c.href, locale).href),
                    })),
                }}
            />
            <div className="space-y-2">
                <PageHeader
                    badge={isEn ? EN_CHECKLISTS_PAGE.badge : 'Strumenti Operativi'}
                    icon={CheckSquare}
                    title={isEn ? EN_CHECKLISTS_PAGE.title : 'Checklist di Sicurezza'}
                    description={
                        isEn
                            ? EN_CHECKLISTS_PAGE.description
                            : "Protocolli rapidi da seguire passo dopo passo. Mobile-first, azionabili e pronti all'uso per gestire ogni situazione civile e digitale."
                    }
                />
                <AiNote />
            </div>
            <ChecklistBrowser
                checklists={checklists}
                categories={isEn ? EN_CHECKLISTS_PAGE.categories : IT_CHECKLIST_CATEGORIES}
            />
            <section className="space-y-4 rounded-xl border border-border bg-surface p-5 text-left md:p-6">
                <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground text-balance">
                    {isEn ? EN_CHECKLISTS_PAGE.whyTitle : 'Perché usare queste checklist?'}
                </h2>
                <p className="max-w-3xl leading-relaxed text-secondary">
                    {isEn
                        ? EN_CHECKLISTS_PAGE.whyBody
                        : 'Nelle situazioni di stress o urgenza burocratica, la memoria è il primo ostacolo. Abbiamo trasformato le guide complesse in liste di controllo per aiutarti a non saltare passaggi critici e mantenere la calma.'}
                </p>
                <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-3">
                    {reasons.map((card, i) => {
                        const Icon = [Smartphone, ListChecks, CheckCircle2][i]
                        return (
                            <div key={card.title} className="space-y-1.5">
                                <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                                <h3 className="font-semibold leading-snug text-foreground">{card.title}</h3>
                                <p className="text-sm leading-relaxed text-secondary">{card.desc}</p>
                            </div>
                        )
                    })}
                </div>
            </section>
        </Container>
    )
}
