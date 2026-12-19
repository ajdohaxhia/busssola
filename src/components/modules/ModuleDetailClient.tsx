'use client'

import { useState } from 'react'
import { motion, Variants } from 'framer-motion'
import { Module } from '@/types'
import {
    Play, Clock,
    ShieldAlert, Users, CheckCircle,
    ShieldCheck, AlertTriangle, Landmark, Compass, ArrowRight, Search, FileText,
} from 'lucide-react'
import { useGameStore } from '@/store/useGameStore'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { SearchBox } from '@/components/ui/SearchBox'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { lessonPath } from '@/lib/lessonPath'
import type { Locale } from '@/i18n/locales'
import type { EnglishModuleTranslation } from '@/data/en/types'
import { resolvePathForLocale, STATIC_ROUTES } from '@/i18n/routes'

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
}

const itemVariants: Variants = {
    hidden: { y: 10, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } },
}

interface RelatedTemplateCard {
    slug: string
    shortTitle: string
    title: string
    summary: string
    estimatedMinutes: number
}

interface ModuleDetailClientProps {
    currentModule: Module
    locale?: Locale
    enTranslation?: EnglishModuleTranslation
    publishedEnLessonIds?: string[]
    relatedTemplates?: RelatedTemplateCard[]
}

export default function ModuleDetailClient({
    currentModule,
    locale = 'it',
    enTranslation,
    publishedEnLessonIds,
    relatedTemplates = [],
}: ModuleDetailClientProps) {
    const isEn = locale === 'en'
    const { modules: progress } = useGameStore()
    const moduleProgress = currentModule
        ? progress[currentModule.id] || { completed: false, lastPlayed: null, lessonsViewed: [] }
        : { completed: false, lastPlayed: null, lessonsViewed: [] }

    const [lessonSearch, setLessonSearch] = useState('')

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

    const filteredLessons = publishedLessons.filter((l) =>
        l.title.toLowerCase().includes(lessonSearch.toLowerCase()),
    )

    const progressPercent = moduleProgress.completed
        ? 100
        : publishedLessons.length > 0
          ? Math.min(
                100,
                ((moduleProgress.lessonsViewed?.filter((id) =>
                    publishedLessons.some((pl) => pl.id === id),
                ).length || 0) /
                    publishedLessons.length) *
                    100,
            )
          : 0

    const isSos = currentModule.category === 'emergenze'
    const totalMinutes = publishedLessons.reduce((acc, l) => acc + (l.estimatedMinutes || 5), 0)
    const moduleDifficulty = currentModule.difficulty ?? 'base'
    const difficultyLabel = isEn
        ? moduleDifficulty === 'base'
            ? 'beginner'
            : moduleDifficulty === 'intermedia'
              ? 'intermediate'
              : 'advanced'
        : moduleDifficulty
    const displayTitle = isEn && enTranslation
        ? enTranslation.title
        : currentModule.title.replace(/Modulo \d+[b]?:\s*/i, '')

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
              { label: 'Guides', href: STATIC_ROUTES.guides.en },
              { label: displayTitle, href: '#' },
          ]
        : [
              { label: 'Catalogo', href: '/moduli' },
              { label: categoryName, href: `/moduli?cat=${currentModule.category}` },
              { label: displayTitle, href: '#' },
          ]

    return (
        <div className="space-y-12 pt-6 pb-8 md:pt-8">
            <Breadcrumbs items={breadcrumbs} />

            {/* OVERVIEW HERO */}
            <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
            >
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
                                {difficultyLabel}
                            </Badge>
                            <Badge variant="outline" className="flex items-center gap-1.5 border-accent-border bg-accent-bg px-2.5 py-1 font-medium normal-case tracking-normal text-accent">
                                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> {isEn ? 'Verified' : 'Verificato'}
                            </Badge>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-display font-semibold tracking-tight leading-[1.1] text-foreground text-balance">
                            {displayTitle}
                        </h1>
                        <p className="max-w-2xl text-lg md:text-xl leading-relaxed text-secondary">
                            {isEn && enTranslation ? enTranslation.description : currentModule.description}
                        </p>
                        {isEn && (
                            <div className="space-y-1 rounded-lg border border-border bg-surface px-4 py-3 text-xs text-muted">
                                <p className="font-semibold text-foreground">
                                    This is a courtesy translation. The official Italian sources prevail.
                                </p>
                                <p>
                                    Busssola is an independent civic guide and does not replace official Public Administration counters or professional legal assistance.
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        {publishedLessons.length > 0 ? (
                            <Button asChild>
                                <LocalizedLink href={lessonPath(currentModule.id, publishedLessons[0])} locale={locale}>
                                    <Play className="mr-2 h-4 w-4 fill-current" aria-hidden="true" />
                                    {(moduleProgress.lessonsViewed?.length || 0) > 0
                                        ? isEn
                                            ? 'Resume'
                                            : 'Riprendi'
                                        : isEn
                                          ? 'Start Now'
                                          : 'Inizia Ora'}
                                </LocalizedLink>
                            </Button>
                        ) : (
                            <div className="flex items-center gap-2 rounded-lg border border-dashed border-border bg-surface-muted px-4 py-3 text-sm font-medium text-secondary">
                                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />{' '}
                                {isEn ? 'Module under source review' : 'Modulo in fase di revisione'}
                            </div>
                        )}

                        {progressPercent > 0 && (
                            <div className="flex flex-col gap-1 rounded-lg border border-border bg-surface px-4 py-2">
                                <span className="text-xs font-semibold text-muted">
                                    {isEn ? 'Progress' : 'Progresso'}
                                </span>
                                <div className="flex items-center gap-3">
                                    <div className="h-1.5 w-32 overflow-hidden rounded-full bg-border text-left">
                                        <div className="h-full bg-accent" style={{ width: `${progressPercent}%` }} />
                                    </div>
                                    <span className="text-sm font-semibold text-foreground">{Math.round(progressPercent)}%</span>
                                </div>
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
            </motion.header>

            {/* LESSONS LIST */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6"
            >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div className="space-y-1 text-left">
                        <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                            {isEn ? 'Step-by-step guides' : 'Piano delle guide'}
                        </h2>
                        <p className="text-secondary">
                            {isEn
                                ? 'Follow in order or search for a specific procedure.'
                                : "Segui l'ordine cronologico o cerca una scheda specifica."}
                        </p>
                    </div>

                    <div className="w-full md:w-80">
                        <SearchBox
                            value={lessonSearch}
                            onChange={setLessonSearch}
                            placeholder={isEn ? 'Search within this module…' : 'Cerca nella guida...'}
                        />
                    </div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 gap-3 md:grid-cols-2"
                >
                    {filteredLessons.length > 0 ? (
                        filteredLessons.map((lesson, idx) => {
                            const isLessonCompleted = (moduleProgress.lessonsViewed || []).includes(lesson.id)
                            const levelLabel = isEn
                                ? lesson.level === 'base'
                                    ? 'beginner'
                                    : lesson.level === 'intermedia'
                                      ? 'intermediate'
                                      : 'advanced'
                                : lesson.level
                            return (
                                <motion.div variants={itemVariants} key={lesson.id}>
                                    <LocalizedLink
                                        href={lessonPath(currentModule.id, lesson)}
                                        locale={locale}
                                        className="group block h-full rounded-xl border border-border bg-surface p-4 transition-colors hover:border-foreground/30 md:p-5"
                                    >
                                        <div className="flex items-start gap-4 text-left">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
                                                {idx + 1}
                                            </span>
                                            <div className="min-w-0 flex-1 space-y-2">
                                                <div className="flex items-start justify-between gap-3 text-left">
                                                    <h3 className="text-lg font-display font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">
                                                        {lesson.title}
                                                    </h3>
                                                    {isLessonCompleted && (
                                                        <div className="shrink-0 rounded-full bg-success-bg p-1 text-success">
                                                            <CheckCircle className="h-4 w-4" aria-hidden="true" />
                                                        </div>
                                                    )}
                                                </div>
                                                <p className="line-clamp-2 text-sm leading-relaxed text-secondary">
                                                    {lesson.summary}
                                                </p>
                                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-muted">
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {lesson.estimatedMinutes} min
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 capitalize">
                                                        <Compass className="h-3.5 w-3.5" aria-hidden="true" /> {levelLabel}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </LocalizedLink>
                                </motion.div>
                            )
                        })
                    ) : (
                        <div className="col-span-full rounded-xl border border-dashed border-border bg-surface px-6 py-12 text-center">
                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-muted">
                                <Search className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <h3 className="text-lg font-display font-semibold text-foreground">
                                {isEn ? 'No guides found' : 'Nessuna scheda trovata'}
                            </h3>
                            <p className="mt-1 text-sm text-secondary">
                                {isEn ? 'Try adjusting your search terms.' : 'Prova a cambiare i termini della ricerca.'}
                            </p>
                        </div>
                    )}
                </motion.div>
            </motion.section>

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
                        {relatedTemplates.map((tpl) => {
                            const href = resolvePathForLocale(`/modelli/${tpl.slug}/`, 'en').href
                            return (
                                <LocalizedLink
                                    key={tpl.slug}
                                    href={href}
                                    locale="en"
                                    className="group block space-y-1.5 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-foreground/30 md:p-5"
                                >
                                    <p className="text-xs font-semibold text-accent">
                                        {tpl.shortTitle} · {tpl.estimatedMinutes} min
                                    </p>
                                    <h3 className="text-lg font-display font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">{tpl.title}</h3>
                                    <p className="text-sm text-secondary">{tpl.summary}</p>
                                </LocalizedLink>
                            )
                        })}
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
