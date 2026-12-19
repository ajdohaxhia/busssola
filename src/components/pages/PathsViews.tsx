import Link from 'next/link'
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Briefcase,
    Clock,
    GraduationCap,
    Heart,
    Lock,
    Navigation,
    ShieldAlert,
    ShieldCheck,
    User,
    Users,
} from 'lucide-react'
import { LEARNING_PATHS } from '@/data/paths'
import { MODULES_MAP } from '@/data/modules-meta'
import { getEnglishModuleTranslation } from '@/data/en/modules'
import {
    EN_IT_ONLY_MODULE_SUMMARIES,
    EN_LEARNING_PATHS,
    EN_PATH_DETAIL_UI,
    EN_PATHS_HUB,
} from '@/data/en/pages/pathsAndSchools'
import type { Locale } from '@/i18n/locales'
import { getPathEnSlug, getPublishedModuleEnSlug, STATIC_ROUTES } from '@/i18n/routes'
import { absoluteUrl, breadcrumbStructuredData } from '@/lib/seo-core'
import { displayModuleTitle } from '@/lib/moduleTitle'
import { cn } from '@/lib/utils'
import { Container } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { JsonLd } from '@/components/seo/JsonLd'
import type { LearningPath, ModuleMetadata } from '@/types'

const ICON_MAP: Record<string, React.ElementType> = {
    onboarding: ShieldCheck,
    security: Lock,
    relational: Users,
    emergency: ShieldAlert,
    audience: GraduationCap,
    citizen: User,
    worker: Briefcase,
    parent: Heart,
    student: GraduationCap,
}

/** Riquadro dell'icona di un percorso: rosso per le emergenze, colore accento per gli altri. */
function iconTone(type: string) {
    return type === 'emergency' ? 'bg-sos-bg text-sos' : 'bg-accent-bg text-accent'
}

/** Etichetta «IT» accanto ai contenuti disponibili solo in italiano. */
const IT_ONLY_TAG =
    'inline-flex items-center rounded border border-border bg-surface-muted px-1.5 py-0.5 font-sans text-[11px] font-semibold tracking-normal text-muted'

function isModuleMetadata(module: ModuleMetadata | undefined): module is ModuleMetadata {
    return Boolean(module)
}

function isLearningPath(path: LearningPath | undefined): path is LearningPath {
    return Boolean(path)
}

export function PathsDirectoryPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'

    const collectionSchema = isEn
        ? {
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              name: EN_PATHS_HUB.seoTitle,
              description: EN_PATHS_HUB.seoDescription,
              url: absoluteUrl(STATIC_ROUTES.paths.en),
              inLanguage: 'en-GB',
          }
        : null

    return (
        <Container size="lg" className="py-8 md:py-12 space-y-10">
            {isEn && collectionSchema && (
                <>
                    <JsonLd data={collectionSchema} />
                    <JsonLd
                        data={breadcrumbStructuredData([
                            { name: 'Home', path: STATIC_ROUTES.home.en },
                            { name: 'Guided Pathways', path: STATIC_ROUTES.paths.en },
                        ])}
                    />
                </>
            )}

            <PageHeader
                badge={isEn ? EN_PATHS_HUB.badge : 'Percorsi Passo-Passo'}
                icon={Navigation}
                title={isEn ? EN_PATHS_HUB.title : 'Trova la situazione più vicina alla tua'}
                description={
                    isEn
                        ? EN_PATHS_HUB.description
                        : 'Abbiamo raggruppato le guide per aiutarti a trovare più velocemente le informazioni giuste, in base a ciò che stai attraversando.'
                }
            />

            {isEn && (
                <p className="rounded-lg border border-border bg-surface px-4 py-2 text-xs text-muted">
                    {EN_PATHS_HUB.courtesyNotice}
                </p>
            )}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {LEARNING_PATHS.map((path) => {
                    const Icon = ICON_MAP[path.type] || ShieldCheck
                    const enPath = isEn ? EN_LEARNING_PATHS[path.id] : undefined
                    const enSlug = isEn ? getPathEnSlug(path.id) : undefined
                    const href = isEn && enSlug ? `${STATIC_ROUTES.paths.en}${enSlug}/` : `/percorsi/${path.id}`

                    return (
                        <Link href={href} key={path.id} className="group">
                            <Card className="flex h-full flex-col gap-4 p-5 text-left transition-colors group-hover:border-foreground/30 md:p-6">
                                <div className="flex items-start justify-between gap-3">
                                    <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', iconTone(path.type))}>
                                        <Icon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted capitalize">
                                        {enPath ? enPath.level : path.level}
                                    </span>
                                </div>

                                <div className="flex-1 space-y-2">
                                    <h2 className="text-xl font-display font-semibold leading-snug tracking-tight text-foreground group-hover:underline underline-offset-4">
                                        {enPath ? enPath.title : path.title}
                                    </h2>
                                    <p className="leading-relaxed text-secondary">
                                        {enPath ? enPath.description : path.description}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                                    <span className="inline-flex items-center gap-1.5">
                                        <Clock className="h-4 w-4" aria-hidden="true" />
                                        {enPath ? enPath.estimatedDuration : path.estimatedDuration}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <Users className="h-4 w-4" aria-hidden="true" />
                                        {enPath ? enPath.audience : path.audience}
                                    </span>
                                    <span className="lowercase">
                                        {path.moduleIds.length} {isEn ? EN_PATHS_HUB.guidesUnit : 'GUIDE'}
                                    </span>
                                </div>

                                <div className="flex items-center gap-1 border-t border-border pt-4 text-sm font-semibold text-accent">
                                    {isEn ? EN_PATHS_HUB.openPath : 'Apri percorso'}{' '}
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                                </div>
                            </Card>
                        </Link>
                    )
                })}
            </div>

            <section className="space-y-3 rounded-xl border border-border bg-surface p-5 md:p-6">
                <h2 className="text-xl md:text-2xl font-display font-semibold tracking-tight text-foreground">
                    {isEn ? EN_PATHS_HUB.ctaTitle : 'Preferisci esplorare da solo?'}
                </h2>
                <p className="max-w-2xl leading-relaxed text-secondary">
                    {isEn
                        ? EN_PATHS_HUB.ctaDescription
                        : "Se cerchi un argomento specifico, puoi sfogliare l'elenco di tutte le guide disponibili nel nostro catalogo completo."}
                </p>
                <Button asChild>
                    <Link href={isEn ? STATIC_ROUTES.guides.en : '/moduli'}>
                        {isEn ? EN_PATHS_HUB.ctaButton : 'Vai al Catalogo'}
                    </Link>
                </Button>
            </section>
        </Container>
    )
}

export function PathDetailPageView({ path, locale = 'it' }: { path: LearningPath; locale?: Locale }) {
    const isEn = locale === 'en'
    const enPath = isEn ? EN_LEARNING_PATHS[path.id] : undefined
    const enSlug = isEn ? getPathEnSlug(path.id) : undefined

    const pathModules = path.moduleIds
        .map((moduleId) => MODULES_MAP.find((m) => m.id === moduleId))
        .filter(isModuleMetadata)

    const relatedPaths = path.relatedPathIds
        .map((relatedId) => LEARNING_PATHS.find((p) => p.id === relatedId))
        .filter(isLearningPath)

    const resolvedEnModules = pathModules.map((mod) => {
        const modEnSlug = getPublishedModuleEnSlug(mod.id)
        const enMod = getEnglishModuleTranslation(mod.id)
        const enFallback = EN_IT_ONLY_MODULE_SUMMARIES[mod.id]
        const isTranslated = Boolean(modEnSlug && enMod)
        return {
            id: mod.id,
            title: isEn ? (isTranslated ? enMod!.title : enFallback?.title ?? mod.title) : mod.title,
            description: isEn ? (isTranslated ? enMod!.description : enFallback?.description ?? mod.description) : mod.description,
            isTranslated,
        }
    })

    const firstModId = resolvedEnModules[0]?.id
    const firstModIsItOnly = isEn && resolvedEnModules[0] && !resolvedEnModules[0].isTranslated

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 md:py-12 space-y-10">
            {isEn && enPath && enSlug && (
                <>
                    <JsonLd
                        data={{
                            '@context': 'https://schema.org',
                            '@type': 'Course',
                            name: enPath.title,
                            description: enPath.description,
                            url: absoluteUrl(`${STATIC_ROUTES.paths.en}${enSlug}/`),
                            inLanguage: 'en-GB',
                            isAccessibleForFree: true,
                        }}
                    />
                    <JsonLd
                        data={breadcrumbStructuredData([
                            { name: 'Home', path: STATIC_ROUTES.home.en },
                            { name: 'Guided Pathways', path: STATIC_ROUTES.paths.en },
                            { name: enPath.title, path: `${STATIC_ROUTES.paths.en}${enSlug}/` },
                        ])}
                    />
                </>
            )}

            <Link
                href={isEn ? STATIC_ROUTES.paths.en : '/percorsi'}
                className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline underline-offset-4"
            >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {isEn ? EN_PATH_DETAIL_UI.backToAll : 'Torna a tutti i percorsi'}
            </Link>

            <header className="space-y-6">
                <div className="space-y-4">
                    <p className="text-sm font-semibold text-accent">
                        {isEn ? `${EN_PATH_DETAIL_UI.pathwayPrefix} · ${enPath?.typeLabel ?? path.type}` : `Percorso ${path.type}`}
                    </p>
                    <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-[1.1] text-foreground text-balance">
                        {enPath ? enPath.title : path.title}
                    </h1>
                    <p className="max-w-3xl text-lg leading-relaxed text-secondary">
                        {enPath ? enPath.description : path.description}
                    </p>
                    {isEn && (
                        <p className="max-w-2xl rounded-lg border border-border bg-surface px-4 py-2 text-xs text-muted">
                            {EN_PATH_DETAIL_UI.courtesyNotice}
                        </p>
                    )}
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 border-y border-border py-4 text-sm">
                    <div className="flex items-center gap-2 text-muted">
                        <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span>
                            {isEn ? EN_PATH_DETAIL_UI.estimatedDuration : 'Durata stimata:'}{' '}
                            <span className="text-foreground">{enPath ? enPath.estimatedDuration : path.estimatedDuration}</span>
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-muted">
                        <Users className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span>
                            {isEn ? EN_PATH_DETAIL_UI.audience : 'Pubblico:'}{' '}
                            <span className="text-foreground">{enPath ? enPath.audience : path.audience}</span>
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-muted">
                        <BookOpen className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span>
                            {isEn ? EN_PATH_DETAIL_UI.contents : 'Contenuto:'}{' '}
                            <span className="text-foreground">
                                {path.moduleIds.length} {isEn ? EN_PATH_DETAIL_UI.modulesUnit : 'Moduli'}
                            </span>
                        </span>
                    </div>
                </div>
            </header>

            <section className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight">
                        {isEn ? EN_PATH_DETAIL_UI.stepsHeading : 'I passi del percorso'}
                    </h2>
                    <span className="text-sm text-muted">
                        {pathModules.length} {isEn ? EN_PATH_DETAIL_UI.orderedStagesUnit : 'tappe ordinate'}
                    </span>
                </div>

                <div className="space-y-3">
                    {resolvedEnModules.map((module, index) => {
                        const cardInner = (
                            <Card className="flex items-start gap-4 p-4 text-left transition-colors group-hover:border-foreground/30 md:p-5">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
                                    {index + 1}
                                </span>
                                <div className="min-w-0 flex-1 space-y-1">
                                    <h3 className="flex flex-wrap items-center gap-2 text-lg font-display font-semibold leading-snug text-foreground">
                                        <span className="group-hover:underline underline-offset-4">{displayModuleTitle(module.title)}</span>
                                        {isEn && !module.isTranslated && (
                                            <span aria-hidden="true" className={IT_ONLY_TAG}>
                                                IT
                                            </span>
                                        )}
                                    </h3>
                                    <p className="line-clamp-2 text-sm leading-relaxed text-secondary">{module.description}</p>
                                </div>
                                <span className="hidden shrink-0 items-center gap-1 self-center text-sm font-semibold text-accent md:inline-flex">
                                    {isEn ? EN_PATH_DETAIL_UI.startLabel : 'Inizia'}{' '}
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                                </span>
                            </Card>
                        )

                        if (isEn) {
                            return (
                                <LocalizedLink
                                    href={`/moduli/${module.id}/`}
                                    locale="en"
                                    hideItalianBadge
                                    key={module.id}
                                    className="group block"
                                >
                                    {cardInner}
                                </LocalizedLink>
                            )
                        }

                        return (
                            <Link href={`/moduli/${module.id}`} key={module.id} className="group block">
                                {cardInner}
                            </Link>
                        )
                    })}
                </div>

                {firstModId && (
                    <div className="pt-2">
                        <Button asChild className="w-full md:w-auto">
                            {isEn ? (
                                <LocalizedLink href={`/moduli/${firstModId}/`} locale="en" hideItalianBadge>
                                    <span>{enPath ? enPath.cta : path.cta}</span>
                                    {firstModIsItOnly && (
                                        <span
                                            aria-hidden="true"
                                            className="ml-2 inline-flex items-center rounded border border-background/35 bg-background/15 px-1.5 py-0.5 text-[11px] font-semibold"
                                        >
                                            IT
                                        </span>
                                    )}
                                </LocalizedLink>
                            ) : (
                                <Link href={`/moduli/${firstModId}`}>{path.cta}</Link>
                            )}
                        </Button>
                    </div>
                )}
            </section>

            {relatedPaths.length > 0 && (
                <section className="space-y-4 border-t border-border pt-8">
                    <h3 className="text-xl font-display font-semibold text-foreground">
                        {isEn ? EN_PATH_DETAIL_UI.relatedHeading : 'Potrebbe interessarti anche...'}
                    </h3>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {relatedPaths.map((related) => {
                            const enRel = isEn ? EN_LEARNING_PATHS[related.id] : undefined
                            const enRelSlug = isEn ? getPathEnSlug(related.id) : undefined
                            const relHref = isEn && enRelSlug ? `${STATIC_ROUTES.paths.en}${enRelSlug}/` : `/percorsi/${related.id}`

                            return (
                                <Link href={relHref} key={related.id} className="group">
                                    <Card className="flex items-center justify-between gap-4 p-4 transition-colors group-hover:border-foreground/30">
                                        <div className="space-y-0.5">
                                            <h4 className="font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">
                                                {enRel ? enRel.title : related.title}
                                            </h4>
                                            <p className="text-sm text-muted">
                                                {enRel ? enRel.estimatedDuration : related.estimatedDuration}
                                            </p>
                                        </div>
                                        <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-foreground" aria-hidden="true" />
                                    </Card>
                                </Link>
                            )
                        })}
                    </div>
                </section>
            )}

            <div className="space-y-3 rounded-xl border border-border bg-surface p-5 md:p-6">
                <h3 className="flex items-center gap-2 text-xl font-display font-semibold">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    {isEn ? EN_PATH_DETAIL_UI.supportHeading : 'Hai bisogno di supporto personalizzato?'}
                </h3>
                <p className="max-w-2xl text-secondary">
                    {isEn
                        ? EN_PATH_DETAIL_UI.supportBody
                        : "Se durante questo percorso incontri argomenti che ti preoccupano o se stai vivendo una situazione difficile, non esitare a contattarci o a consultare l'Area SOS."}
                </p>
                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                    <Button asChild variant="outline">
                        <Link href={isEn ? STATIC_ROUTES.contact.en : '/contact'}>
                            {isEn ? EN_PATH_DETAIL_UI.contactCta : 'Contatta un esperto'}
                        </Link>
                    </Button>
                    <Button asChild variant="destructive">
                        <Link href={isEn ? STATIC_ROUTES.sos.en : '/sos'}>
                            {isEn ? EN_PATH_DETAIL_UI.sosCta : 'Vedi Area SOS'}
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    )
}
