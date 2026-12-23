import type { Module } from '@/types'
import { AiNote } from '@/components/ui/AiNote'
import { AlertTriangle, ArrowRight, Clock, FileText, Landmark, ShieldAlert, Users } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { ModuleLessonList, ModuleStart } from '@/components/modules/ModuleActions'
import { lessonPath } from '@/lib/lessonPath'
import { displayModuleTitle } from '@/lib/moduleTitle'
import type { Locale } from '@/i18n/locales'
import type { EnglishModuleTranslation } from '@/data/en/types'

interface RelatedTemplateCard {
    slug: string
    shortTitle: string
    title: string
    summary: string
    estimatedMinutes: number
}

interface ModuleDetailProps {
    currentModule: Module
    locale?: Locale
    enTranslation?: EnglishModuleTranslation
    publishedEnLessonIds?: string[]
    relatedTemplates?: RelatedTemplateCard[]
}

/** Pagina di un modulo. È un componente server: al browser arrivano l’elenco delle guide e l’avanzamento. */
export function ModuleDetail({
    currentModule,
    locale = 'it',
    enTranslation,
    publishedEnLessonIds,
    relatedTemplates = [],
}: ModuleDetailProps) {
    const isEn = locale === 'en'
    const basePublishedLessons = currentModule.lessons.filter(
        (l) => l.status === 'published' && l.qualityGatePassed,
    )

    const publishedLessons = isEn && publishedEnLessonIds
        ? basePublishedLessons
            .filter((l) => publishedEnLessonIds.includes(l.id))
            .map((l) => {
                const ov = enTranslation?.lessons[l.id]
                return ov ? { ...l, title: ov.title, summary: ov.summary } : l
            })
        : basePublishedLessons

    const italianOnlyLessons = isEn && publishedEnLessonIds && enTranslation?.italianOnlyLessons
        ? basePublishedLessons
            .filter((l) => !publishedEnLessonIds.includes(l.id))
            .map((l) => ({
                baseLesson: l,
                summary: enTranslation.italianOnlyLessons![l.id],
            }))
            .filter((x) => Boolean(x.summary))
        : []

    const isSos = currentModule.category === 'emergenze'
    const totalMinutes = publishedLessons.reduce((acc, l) => acc + (l.estimatedMinutes || 5), 0)
    const moduleDifficulty = currentModule.difficulty ?? 'base'
    const levelLabel = (level: string) =>
        isEn ? (level === 'base' ? 'beginner' : level === 'intermedia' ? 'intermediate' : 'advanced') : level
    const displayTitle = isEn && enTranslation
        ? enTranslation.title
        : displayModuleTitle(currentModule.title)

    const categoryLabels: Record<string, string> = isEn
        ? {
              documenti: 'Documents & Identity',
              lavoro: 'Work & INPS',
              casa: 'Housing & Residence',
              soldi: 'Money & Banking',
              bonus: 'Benefits & ISEE',
              sanita: 'Healthcare',
              famiglia: 'School & Family',
              scuola: 'School & Digital Family',
              sicurezza: 'Privacy & Accounts',
              privacy: 'Privacy & Smartphones',
              truffe: 'Scams & Phishing',
              emergenze: 'Digital SOS',
              immigrazione: 'Immigration & Permits',
              consumatori: 'Consumer Rights',
              mobilita: 'Mobility & Vehicles',
              universita: 'University & Students',
              anziani: 'Older Adults & Caregivers',
              disabilita: 'Disability & Law 104',
              'casa-digitale': 'Smart Home Security',
              giustizia: 'Civil Justice',
          }
        : {
              documenti: 'Documenti e Identità',
              lavoro: 'Lavoro e INPS',
              casa: 'Casa e Residenza',
              soldi: 'Soldi e Banche',
              bonus: 'Bonus e ISEE',
              sanita: 'Sanità',
              famiglia: 'Scuola e Famiglia',
              scuola: 'Scuola e Famiglia Digitale',
              sicurezza: 'Privacy e Account',
              privacy: 'Privacy e Smartphone',
              truffe: 'Truffe e Phishing',
              emergenze: 'SOS Digitali',
              immigrazione: 'Immigrazione e Permessi',
              consumatori: 'Diritti dei Consumatori',
              mobilita: 'Mobilità e Veicoli',
              universita: 'Università e Studenti',
              anziani: 'Anziani e Caregiver',
              disabilita: 'Disabilità e Legge 104',
              'casa-digitale': 'Casa Digitale e Sicurezza',
              giustizia: 'Giustizia Civile',
          }
    const categoryName = currentModule.category
        ? categoryLabels[currentModule.category as string] || currentModule.category
        : isEn
          ? 'Guide'
          : 'Guida'

    const audience = isEn
        ? moduleDifficulty === 'base'
            ? 'For everyone, including young people and newcomers.'
            : moduleDifficulty === 'intermedia'
              ? 'Regular users, families and young adults.'
              : 'More experienced users, educators or those seeking advanced guidance.'
        : moduleDifficulty === 'base'
          ? 'Per tutti, inclusi ragazzi e principianti.'
          : moduleDifficulty === 'intermedia'
            ? 'Utenti regolari, famiglie e giovani adulti.'
            : 'Utenti più esperti, educatori o chi cerca tutele avanzate.'

    const breadcrumbs = isEn
        ? [
              { label: 'Guides', href: '/moduli/' },
              { label: displayTitle, href: '#' },
          ]
        : [
              { label: 'Guide', href: '/moduli/' },
              ...(currentModule.category
                  ? [{ label: categoryName, href: `/moduli/categoria/${currentModule.category}/` }]
                  : []),
              { label: displayTitle, href: '#' },
          ]

    return (
        <div className="space-y-12 pt-6 pb-8 md:pt-8">
            <Breadcrumbs items={breadcrumbs} />

            {/* OVERVIEW HERO */}
            <header className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Left Col: Main Info */}
                <div className="flex flex-col justify-center space-y-6 text-left lg:col-span-7">
                    {isSos && (
                        <div className="flex items-start gap-3 rounded-xl border border-sos-border bg-sos-bg p-4 md:p-5">
                            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-sos" aria-hidden="true" />
                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold text-sos">
                                    {isEn ? 'Ongoing emergency?' : 'Emergenza in corso?'}
                                </h4>
                                <p className="leading-relaxed text-foreground">
                                    {isEn
                                        ? 'Follow immediate response protocols calmly.'
                                        : 'Segui i protocolli di reazione immediata con calma.'}
                                </p>
                                <LocalizedLink
                                    routeKey="sos"
                                    locale={locale}
                                    className="inline-flex items-center gap-2 rounded-md bg-sos px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sos-hover"
                                >
                                    {isEn ? 'Open SOS Centre' : 'Vai al Centro SOS'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </LocalizedLink>
                            </div>
                        </div>
                    )}

                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="muted" className="px-2.5 py-1 font-medium capitalize tracking-normal">
                                {levelLabel(moduleDifficulty)}
                            </Badge>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-display font-semibold tracking-tight leading-[1.1] text-foreground text-balance">
                            {displayTitle}
                        </h1>
                        <p className="max-w-2xl text-lg md:text-xl leading-relaxed text-secondary">
                            {isEn && enTranslation ? enTranslation.description : currentModule.description}
                        </p>
                        <AiNote />
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        {publishedLessons.length > 0 ? (
                            <ModuleStart
                                moduleId={currentModule.id}
                                firstHref={lessonPath(currentModule.id, publishedLessons[0])}
                                lessonIds={publishedLessons.map((l) => l.id)}
                            />
                        ) : (
                            <div className="flex items-center gap-2 rounded-lg border border-dashed border-border bg-surface-muted px-4 py-3 text-sm font-medium text-secondary">
                                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />{' '}
                                {isEn ? 'Module under source review' : 'Modulo in fase di revisione'}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Col: Practical Metadata Card */}
                <div className="lg:col-span-5">
                    <div className="w-full space-y-4 rounded-xl border border-border bg-surface p-5 md:p-6">
                        <h3 className="text-lg font-display font-semibold text-foreground">
                            {isEn ? 'Useful Info' : 'Info Utili'}
                        </h3>
                        <ul className="m-0 list-none space-y-4 p-0 text-left">
                            <li className="flex items-start gap-3">
                                <Users className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                <div className="space-y-0.5">
                                    <p className="text-xs font-semibold text-muted">
                                        {isEn ? 'Who it is for' : 'Per chi è'}
                                    </p>
                                    <p className="text-sm leading-relaxed text-foreground">{audience}</p>
                                </div>
                            </li>
                            {(enTranslation?.mainEntity || currentModule.mainEntity) && (
                                <li className="flex items-start gap-3">
                                    <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                    <div className="space-y-0.5">
                                        <p className="text-xs font-semibold text-muted">
                                            {isEn ? 'Main Authority' : 'Ente Principale'}
                                        </p>
                                        <p className="text-sm leading-relaxed text-foreground">
                                            {isEn && enTranslation?.mainEntity ? enTranslation.mainEntity : currentModule.mainEntity}
                                        </p>
                                    </div>
                                </li>
                            )}
                            <li className="flex items-start gap-3">
                                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                <div className="space-y-0.5">
                                    <p className="text-xs font-semibold text-muted">
                                        {isEn ? 'Estimated time' : 'Tempo stimato'}
                                    </p>
                                    <p className="text-sm leading-relaxed text-foreground">
                                        {isEn
                                            ? `Around ${totalMinutes} minutes to read all ${publishedLessons.length} English guides.`
                                            : `Circa ${totalMinutes} minuti per completare le ${publishedLessons.length} guide.`}
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>

            <ModuleLessonList
                moduleId={currentModule.id}
                lessons={publishedLessons.map((l) => ({
                    id: l.id,
                    href: lessonPath(currentModule.id, l),
                    title: l.title,
                    summary: l.summary,
                    estimatedMinutes: l.estimatedMinutes,
                    levelLabel: levelLabel(l.level),
                }))}
            />

            {/* Held-back lessons available in Italian while official source review is completed */}
            {isEn && italianOnlyLessons.length > 0 && (
                <section className="space-y-4 border-t border-border pt-8">
                    <div className="space-y-1 text-left">
                        <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                            Available only in Italian for now
                        </h2>
                        <p className="max-w-3xl text-sm text-secondary">
                            These procedures are temporarily held back from the English edition while fee, timing or official portal details are updated against Italian government sources. You can still read the Italian pages directly:
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                        {italianOnlyLessons.map(({ baseLesson, summary }) => (
                            <LocalizedLink
                                key={baseLesson.id}
                                href={lessonPath(currentModule.id, baseLesson)}
                                locale="en"
                                className="group block space-y-1.5 rounded-xl border border-border bg-surface p-4 text-left transition-colors hover:border-foreground/30 md:p-5"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="text-lg font-display font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">
                                        {summary.title}
                                    </h3>
                                </div>
                                <p className="text-sm leading-relaxed text-secondary">{summary.summary}</p>
                            </LocalizedLink>
                        ))}
                    </div>
                </section>
            )}

            {/* Related Document Kits */}
            {isEn && relatedTemplates.length > 0 && (
                <section className="space-y-4 border-t border-border pt-8 text-left">
                    <h2 className="flex items-center gap-2 text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                        <FileText className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                        Related Document Kits
                    </h2>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {relatedTemplates.map((tpl) => (
                            <LocalizedLink
                                key={tpl.slug}
                                href={`/modelli/${tpl.slug}/`}
                                locale="en"
                                className="group block space-y-1.5 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-foreground/30 md:p-5"
                            >
                                <p className="text-xs font-semibold text-accent">
                                    {tpl.shortTitle} · {tpl.estimatedMinutes} min
                                </p>
                                <h3 className="text-lg font-display font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">{tpl.title}</h3>
                                <p className="text-sm text-secondary">{tpl.summary}</p>
                            </LocalizedLink>
                        ))}
                    </div>
                </section>
            )}

            {/* REVISION FOOTER (IT) */}
            {!isEn && publishedLessons.length < currentModule.lessons.length && (
                <div className="rounded-xl border border-warning/25 bg-warning-bg p-4 md:p-5">
                    <p className="flex items-center gap-2 text-sm font-semibold text-warning">
                        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" /> Nota sulla pubblicazione
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-secondary">
                        Alcune lezioni di questo modulo sono attualmente in fase di revisione fonti (Quality Gate) e verranno pubblicate a breve.
                    </p>
                </div>
            )}
        </div>
    )
}
