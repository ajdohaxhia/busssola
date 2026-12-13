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
import { cn } from '@/lib/utils'
import { Container } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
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

const COLOR_MAP: Record<string, string> = {
    onboarding: 'text-primary bg-primary/10 border-primary/20 hover:border-primary/50',
    security: 'text-indigo-600 bg-indigo-50 border-indigo-100 hover:border-indigo-400',
    relational: 'text-emerald-600 bg-emerald-50 border-emerald-100 hover:border-emerald-400',
    emergency: 'text-sos bg-sos/10 border-sos-border hover:border-sos',
    audience: 'text-fuchsia-600 bg-fuchsia-50 border-fuchsia-100 hover:border-fuchsia-400',
    citizen: 'text-blue-600 bg-blue-50 border-blue-100 hover:border-blue-400',
    worker: 'text-cyan-600 bg-cyan-50 border-cyan-100 hover:border-cyan-400',
    parent: 'text-orange-600 bg-orange-50 border-orange-100 hover:border-orange-400',
    student: 'text-violet-600 bg-violet-50 border-violet-100 hover:border-violet-400',
}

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
        <Container size="lg" className="py-12 space-y-16">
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
                <p className="rounded-xl border border-border bg-surface p-4 text-xs text-secondary">
                    {EN_PATHS_HUB.courtesyNotice}
                </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {LEARNING_PATHS.map((path) => {
                    const Icon = ICON_MAP[path.type] || ShieldCheck
                    const colors = COLOR_MAP[path.type] || COLOR_MAP.onboarding
                    const enPath = isEn ? EN_LEARNING_PATHS[path.id] : undefined
                    const enSlug = isEn ? getPathEnSlug(path.id) : undefined
                    const href = isEn && enSlug ? `${STATIC_ROUTES.paths.en}${enSlug}/` : `/percorsi/${path.id}`

                    return (
                        <Link href={href} key={path.id} className="group">
                            <Card
                                className={cn(
                                    'h-full flex flex-col border-2 p-10 rounded-[3rem] bg-surface transition-all shadow-sm space-y-8 group-hover:shadow-2xl group-hover:border-primary/20',
                                )}
                            >
                                <div className="flex justify-between items-start">
                                    <div
                                        className={cn(
                                            'w-16 h-16 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-primary group-hover:text-white group-hover:rotate-3',
                                            colors.split(' ')[0],
                                            colors.split(' ')[1],
                                        )}
                                    >
                                        <Icon className="w-8 h-8" strokeWidth={2.5} />
                                    </div>
                                    <Badge variant="muted" className="capitalize rounded-lg px-3 py-1 font-black text-[10px] uppercase tracking-widest">
                                        {enPath ? enPath.level : path.level}
                                    </Badge>
                                </div>

                                <div className="space-y-6 flex-1 text-left">
                                    <div className="space-y-3">
                                        <h2 className="text-3xl font-display font-black text-foreground group-hover:text-primary transition-colors tracking-tight">
                                            {enPath ? enPath.title : path.title}
                                        </h2>
                                        <p className="text-lg text-secondary leading-relaxed font-medium">
                                            {enPath ? enPath.description : path.description}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-3 pt-4">
                                        <div className="flex items-center gap-2 text-xs font-bold text-secondary/60 bg-surface-muted px-3 py-2 rounded-xl border border-border/60 shadow-sm">
                                            <Clock className="w-4 h-4" />
                                            {enPath ? enPath.estimatedDuration : path.estimatedDuration}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs font-bold text-secondary/60 bg-surface-muted px-3 py-2 rounded-xl border border-border/60 shadow-sm">
                                            <Users className="w-4 h-4" />
                                            {enPath ? enPath.audience : path.audience}
                                        </div>
                                        <div className="flex items-center gap-2 text-[10px] font-black text-primary bg-primary/5 px-3 py-2 rounded-xl border border-primary/10 tracking-widest uppercase shadow-sm">
                                            {path.moduleIds.length} {isEn ? EN_PATHS_HUB.guidesUnit : 'GUIDE'}
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className={cn(
                                        'flex items-center font-black uppercase tracking-[0.2em] text-[11px] pt-6 border-t border-border/40',
                                        colors.split(' ')[0],
                                    )}
                                >
                                    {isEn ? EN_PATHS_HUB.openPath : 'Apri percorso'}{' '}
                                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-2" />
                                </div>
                            </Card>
                        </Link>
                    )
                })}
            </div>

            <section className="bg-ink text-ink-foreground rounded-[4rem] p-12 md:p-20 relative overflow-hidden text-center space-y-10">
                <div className="absolute top-0 right-0 p-24 opacity-[0.05] pointer-events-none">
                    <ShieldCheck size={400} />
                </div>
                <div className="max-w-2xl mx-auto space-y-6 relative z-10 text-center">
                    <h2 className="text-4xl md:text-6xl font-display font-black text-white tracking-tight leading-tight">
                        {isEn ? EN_PATHS_HUB.ctaTitle : 'Preferisci esplorare da solo?'}
                    </h2>
                    <p className="text-white/60 text-xl font-medium">
                        {isEn
                            ? EN_PATHS_HUB.ctaDescription
                            : "Se cerchi un argomento specifico, puoi sfogliare l'elenco di tutte le guide disponibili nel nostro catalogo completo."}
                    </p>
                    <Button asChild size="lg" className="bg-white text-ink hover:bg-white/90 rounded-2xl h-16 px-10 font-black uppercase tracking-widest active:scale-95 transition-all">
                        <Link href={isEn ? STATIC_ROUTES.guides.en : '/moduli'}>
                            {isEn ? EN_PATHS_HUB.ctaButton : 'Vai al Catalogo'}
                        </Link>
                    </Button>
                </div>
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
        <div className="max-w-5xl mx-auto px-4 py-12 space-y-16">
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
                className="inline-flex items-center text-secondary hover:text-primary transition-colors mb-8 group"
            >
                <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
                {isEn ? EN_PATH_DETAIL_UI.backToAll : 'Torna a tutti i percorsi'}
            </Link>

            <header className="space-y-8">
                <div className="space-y-4">
                    <Badge variant="outline" className="rounded-full px-4 py-1 text-primary border-primary/20 bg-primary/5 uppercase tracking-wider text-xs font-bold">
                        {isEn ? `${EN_PATH_DETAIL_UI.pathwayPrefix} · ${enPath?.typeLabel ?? path.type}` : `Percorso ${path.type}`}
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground">
                        {enPath ? enPath.title : path.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-secondary leading-relaxed max-w-3xl">
                        {enPath ? enPath.description : path.description}
                    </p>
                    {isEn && (
                        <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-3 max-w-2xl">
                            {EN_PATH_DETAIL_UI.courtesyNotice}
                        </p>
                    )}
                </div>

                <div className="flex flex-wrap gap-6 border-y border-border py-6">
                    <div className="flex items-center gap-2 text-foreground font-medium">
                        <Clock className="w-5 h-5 text-primary" />
                        <span>
                            {isEn ? EN_PATH_DETAIL_UI.estimatedDuration : 'Durata stimata:'}{' '}
                            <span className="text-secondary">{enPath ? enPath.estimatedDuration : path.estimatedDuration}</span>
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground font-medium">
                        <Users className="w-5 h-5 text-primary" />
                        <span>
                            {isEn ? EN_PATH_DETAIL_UI.audience : 'Pubblico:'}{' '}
                            <span className="text-secondary">{enPath ? enPath.audience : path.audience}</span>
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground font-medium">
                        <BookOpen className="w-5 h-5 text-primary" />
                        <span>
                            {isEn ? EN_PATH_DETAIL_UI.contents : 'Contenuto:'}{' '}
                            <span className="text-secondary">
                                {path.moduleIds.length} {isEn ? EN_PATH_DETAIL_UI.modulesUnit : 'Moduli'}
                            </span>
                        </span>
                    </div>
                </div>
            </header>

            <section className="space-y-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight">
                        {isEn ? EN_PATH_DETAIL_UI.stepsHeading : 'I passi del percorso'}
                    </h2>
                    <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-emerald-100">
                        {pathModules.length} {isEn ? EN_PATH_DETAIL_UI.orderedStagesUnit : 'tappe ordinate'}
                    </Badge>
                </div>

                <div className="space-y-4">
                    {resolvedEnModules.map((module, index) => {
                        const cardInner = (
                            <Card className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 border border-border bg-surface hover:border-primary/40 hover:shadow-md transition-all rounded-[1.5rem]">
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-background border-2 border-primary/20 text-primary font-display font-bold text-xl shrink-0 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
                                    {index + 1}
                                </div>
                                <div className="flex-1 text-center md:text-left space-y-1">
                                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors flex flex-wrap items-center justify-center md:justify-start gap-2">
                                        <span>{module.title}</span>
                                        {isEn && !module.isTranslated && (
                                            <span
                                                aria-hidden="true"
                                                className="inline-flex items-center rounded border border-border bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted"
                                            >
                                                IT
                                            </span>
                                        )}
                                    </h3>
                                    <p className="text-secondary leading-relaxed line-clamp-2">{module.description}</p>
                                </div>
                                <div className="hidden md:flex items-center gap-2 text-primary font-semibold">
                                    {isEn ? EN_PATH_DETAIL_UI.startLabel : 'Inizia'}{' '}
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </div>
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
                    <div className="pt-8">
                        <Button asChild size="lg" className="w-full md:w-auto rounded-xl h-14 px-10 text-lg font-bold shadow-lg shadow-primary/20">
                            {isEn ? (
                                <LocalizedLink href={`/moduli/${firstModId}/`} locale="en" hideItalianBadge>
                                    <span>{enPath ? enPath.cta : path.cta}</span>
                                    {firstModIsItOnly && (
                                        <span
                                            aria-hidden="true"
                                            className="ml-2 inline-flex items-center rounded border border-primary-foreground/35 bg-primary-foreground/15 px-1.5 py-0.5 text-xs font-bold uppercase tracking-wider"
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
                <section className="space-y-8 pt-12 border-t border-border">
                    <h3 className="text-2xl font-display font-bold tracking-tight italic text-secondary">
                        {isEn ? EN_PATH_DETAIL_UI.relatedHeading : 'Potrebbe interessarti anche...'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {relatedPaths.map((related) => {
                            const enRel = isEn ? EN_LEARNING_PATHS[related.id] : undefined
                            const enRelSlug = isEn ? getPathEnSlug(related.id) : undefined
                            const relHref = isEn && enRelSlug ? `${STATIC_ROUTES.paths.en}${enRelSlug}/` : `/percorsi/${related.id}`

                            return (
                                <Link href={relHref} key={related.id} className="group">
                                    <Card className="p-6 border border-border bg-surface hover:border-foreground/20 transition-all rounded-2xl flex justify-between items-center">
                                        <div className="space-y-1">
                                            <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                                                {enRel ? enRel.title : related.title}
                                            </h4>
                                            <p className="text-sm text-secondary">
                                                {enRel ? enRel.estimatedDuration : related.estimatedDuration}
                                            </p>
                                        </div>
                                        <ArrowRight className="w-5 h-5 text-secondary group-hover:text-primary transition-all" />
                                    </Card>
                                </Link>
                            )
                        })}
                    </div>
                </section>
            )}

            <div className="bg-primary/5 rounded-[2rem] p-8 md:p-12 text-center space-y-4">
                <ShieldCheck className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-display font-bold">
                    {isEn ? EN_PATH_DETAIL_UI.supportHeading : 'Hai bisogno di supporto personalizzato?'}
                </h3>
                <p className="text-secondary max-w-xl mx-auto">
                    {isEn
                        ? EN_PATH_DETAIL_UI.supportBody
                        : "Se durante questo percorso incontri argomenti che ti preoccupano o se stai vivendo una situazione difficile, non esitare a contattarci o a consultare l'Area SOS."}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                    <Button asChild variant="outline" className="rounded-xl">
                        <Link href={isEn ? STATIC_ROUTES.contact.en : '/contact'}>
                            {isEn ? EN_PATH_DETAIL_UI.contactCta : 'Contatta un esperto'}
                        </Link>
                    </Button>
                    <Button asChild variant="destructive" className="rounded-xl">
                        <Link href={isEn ? STATIC_ROUTES.sos.en : '/sos'}>
                            {isEn ? EN_PATH_DETAIL_UI.sosCta : 'Vedi Area SOS'}
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    )
}
