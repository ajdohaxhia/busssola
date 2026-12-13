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
import { Container } from '@/components/ui/Container'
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
        <Container size="lg" className="py-12 space-y-12 min-h-screen">
            <Breadcrumbs items={breadcrumbs} />

            {/* OVERVIEW HERO */}
            <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16"
            >
                {/* Left Col: Main Info */}
                <div className="lg:col-span-7 space-y-10 flex flex-col justify-center text-left">
                    {isSos && (
                        <div className="bg-sos text-white rounded-[2rem] p-8 flex items-start gap-6 shadow-xl shadow-sos/20">
                            <div className="bg-white/20 p-4 rounded-2xl shrink-0">
                                <ShieldAlert className="w-8 h-8" />
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-black uppercase tracking-widest text-xs opacity-70">
                                    {isEn ? 'Ongoing emergency?' : 'Emergenza in corso?'}
                                </h4>
                                <p className="text-xl font-bold leading-tight">
                                    {isEn
                                        ? 'Follow immediate response protocols calmly.'
                                        : 'Segui i protocolli di reazione immediata con calma.'}
                                </p>
                                <LocalizedLink
                                    routeKey="sos"
                                    locale={locale}
                                    className="inline-flex items-center gap-2 font-black uppercase tracking-widest text-xs bg-white text-sos px-4 py-2 rounded-xl mt-2 hover:bg-white/90 transition-all"
                                >
                                    {isEn ? 'Open SOS Centre' : 'Vai al Centro SOS'} <ArrowRight className="w-4 h-4" />
                                </LocalizedLink>
                            </div>
                        </div>
                    )}

                    <div className="space-y-6">
                        <div className="flex flex-wrap items-center gap-3">
                            <Badge variant="muted" className="px-3 py-1 font-black uppercase tracking-widest text-[10px]">
                                {difficultyLabel}
                            </Badge>
                            <Badge variant="outline" className="text-primary border-primary/20 px-3 py-1 font-black uppercase tracking-widest text-[10px] bg-primary/5 flex items-center gap-1.5 shadow-sm">
                                <ShieldCheck className="w-3.5 h-3.5" /> {isEn ? 'Verified' : 'Verificato'}
                            </Badge>
                        </div>

                        <h1 className="text-4xl md:text-7xl font-display font-black tracking-tight text-foreground leading-[1.05]">
                            {displayTitle}
                        </h1>
                        <p className="text-xl md:text-2xl text-secondary leading-relaxed font-medium max-w-2xl">
                            {isEn && enTranslation ? enTranslation.description : currentModule.description}
                        </p>
                        {isEn && (
                            <div className="rounded-xl border border-border bg-surface p-4 text-xs text-secondary space-y-1.5">
                                <p className="font-semibold text-foreground">
                                    This is a courtesy translation. The official Italian sources prevail.
                                </p>
                                <p>
                                    Busssola is an independent civic guide and does not replace official Public Administration counters or professional legal assistance.
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-4">
                        {publishedLessons.length > 0 ? (
                            <Button asChild size="lg" className="rounded-2xl h-16 px-10 text-lg shadow-2xl shadow-primary/30 font-black uppercase tracking-widest active:scale-95 transition-all">
                                <LocalizedLink href={lessonPath(currentModule.id, publishedLessons[0])} locale={locale}>
                                    <Play className="w-5 h-5 mr-3 fill-current" />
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
                            <div className="bg-surface-muted border-2 border-dashed border-border p-6 rounded-2xl text-secondary flex items-center gap-3 font-bold">
                                <AlertTriangle className="w-6 h-6" />{' '}
                                {isEn ? 'Module under source review' : 'Modulo in fase di revisione'}
                            </div>
                        )}

                        {progressPercent > 0 && (
                            <div className="flex flex-col gap-1 px-6 py-3 bg-surface border border-border rounded-2xl shadow-sm">
                                <span className="text-[10px] font-black uppercase tracking-widest text-secondary/40">
                                    {isEn ? 'Progress' : 'Progresso'}
                                </span>
                                <div className="flex items-center gap-3">
                                    <div className="w-32 h-2 bg-surface-muted rounded-full overflow-hidden text-left">
                                        <div className="h-full bg-primary" style={{ width: `${progressPercent}%` }} />
                                    </div>
                                    <span className="text-sm font-black text-primary">{Math.round(progressPercent)}%</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Col: Practical Metadata Card */}
                <div className="lg:col-span-5">
                    <div className="w-full bg-surface border border-border rounded-[3rem] p-10 space-y-10 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all">
                        <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform">
                            <Compass size={200} />
                        </div>
                        <div className="relative z-10 space-y-8">
                            <h3 className="text-xs font-black text-secondary/40 uppercase tracking-[0.3em] border-b border-border pb-4">
                                {isEn ? 'Useful Info' : 'Info Utili'}
                            </h3>
                            <ul className="space-y-8 m-0 p-0 list-none text-left">
                                <li className="flex items-start gap-5">
                                    <div className="bg-primary/5 border border-primary/10 p-3 rounded-2xl shrink-0 text-primary">
                                        <Users className="w-6 h-6" strokeWidth={2.5} />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-black text-foreground uppercase tracking-wider">
                                            {isEn ? 'Who it is for' : 'Per chi è'}
                                        </p>
                                        <p className="text-sm text-secondary leading-relaxed font-medium">{audience}</p>
                                    </div>
                                </li>
                                {(enTranslation?.mainEntity || currentModule.mainEntity) && (
                                    <li className="flex items-start gap-5">
                                        <div className="bg-primary/5 border border-primary/10 p-3 rounded-2xl shrink-0 text-primary">
                                            <Landmark className="w-6 h-6" strokeWidth={2.5} />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-black text-foreground uppercase tracking-wider">
                                                {isEn ? 'Main Authority' : 'Ente Principale'}
                                            </p>
                                            <p className="text-sm text-secondary leading-relaxed font-medium">
                                                {isEn && enTranslation?.mainEntity ? enTranslation.mainEntity : currentModule.mainEntity}
                                            </p>
                                        </div>
                                    </li>
                                )}
                                <li className="flex items-start gap-5">
                                    <div className="bg-primary/5 border border-primary/10 p-3 rounded-2xl shrink-0 text-primary">
                                        <Clock className="w-6 h-6" strokeWidth={2.5} />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-black text-foreground uppercase tracking-wider">
                                            {isEn ? 'Estimated time' : 'Tempo stimato'}
                                        </p>
                                        <p className="text-sm text-secondary leading-relaxed font-medium">
                                            {isEn
                                                ? `Around ${totalMinutes} minutes to read all ${publishedLessons.length} English guides.`
                                                : `Circa ${totalMinutes} minuti per completare le ${publishedLessons.length} guide.`}
                                        </p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </motion.header>

            {/* LESSONS LIST */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-10"
            >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b-2 border-border">
                    <div className="space-y-2 text-left">
                        <h2 className="text-3xl font-display font-black text-foreground tracking-tight uppercase tracking-tighter">
                            {isEn ? 'Step-by-step guides' : 'Piano delle guide'}
                        </h2>
                        <p className="text-lg text-secondary font-medium">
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
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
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
                                        className="group block overflow-hidden rounded-[2.5rem] bg-surface border-2 border-border hover:border-primary/40 hover:shadow-2xl transition-all p-8 h-full relative"
                                    >
                                        <div className="flex items-start gap-6 text-left">
                                            <div className="w-12 h-12 shrink-0 rounded-2xl bg-surface-muted border-2 border-border flex items-center justify-center text-lg font-black text-secondary/40 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all shadow-inner">
                                                {idx + 1}
                                            </div>
                                            <div className="w-full space-y-4">
                                                <div className="flex items-start justify-between gap-4 text-left">
                                                    <h3 className="font-display font-black text-foreground group-hover:text-primary transition-colors leading-tight text-xl tracking-tight">
                                                        {lesson.title}
                                                    </h3>
                                                    {isLessonCompleted && (
                                                        <div className="bg-emerald-100 text-emerald-600 p-1.5 rounded-full shrink-0 shadow-sm border border-emerald-200">
                                                            <CheckCircle className="w-4 h-4" strokeWidth={3} />
                                                        </div>
                                                    )}
                                                </div>
                                                <p className="text-base text-secondary line-clamp-2 leading-relaxed font-medium opacity-80">
                                                    {lesson.summary}
                                                </p>
                                                <div className="flex items-center gap-4 text-[10px] font-black text-secondary/40 pt-2 uppercase tracking-widest">
                                                    <span className="flex items-center gap-1.5 bg-surface-muted px-2 py-1 rounded-md shadow-sm border border-border/60">
                                                        <Clock className="w-3.5 h-3.5" /> {lesson.estimatedMinutes} MIN
                                                    </span>
                                                    <span className="flex items-center gap-1.5 bg-surface-muted px-2 py-1 rounded-md shadow-sm border border-border/60">
                                                        <Compass className="w-3.5 h-3.5" /> {levelLabel}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </LocalizedLink>
                                </motion.div>
                            )
                        })
                    ) : (
                        <div className="col-span-full py-24 text-center bg-surface border-4 border-dashed border-border rounded-[4rem]">
                            <div className="w-20 h-20 bg-surface-muted flex items-center justify-center rounded-full mx-auto mb-6 text-secondary/20">
                                <Search size={64} />
                            </div>
                            <h3 className="text-2xl font-bold text-foreground mb-2">
                                {isEn ? 'No guides found' : 'Nessuna scheda trovata'}
                            </h3>
                            <p className="text-secondary font-medium">
                                {isEn ? 'Try adjusting your search terms.' : 'Prova a cambiare i termini della ricerca.'}
                            </p>
                        </div>
                    )}
                </motion.div>
            </motion.section>

            {/* Held-back lessons available in Italian while official source review is completed */}
            {isEn && italianOnlyLessons.length > 0 && (
                <section className="space-y-6 pt-4 border-t border-border">
                    <div className="space-y-2 text-left">
                        <h2 className="text-2xl font-display font-bold text-foreground">
                            Available only in Italian for now
                        </h2>
                        <p className="text-sm text-secondary max-w-3xl">
                            These procedures are temporarily held back from the English edition while fee, timing or official portal details are updated against Italian government sources. You can still read the Italian pages directly:
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {italianOnlyLessons.map(({ baseLesson, summary }) => (
                            <LocalizedLink
                                key={baseLesson.id}
                                href={lessonPath(currentModule.id, baseLesson)}
                                locale="en"
                                className="rounded-2xl border border-border bg-surface p-6 space-y-2 hover:border-primary transition-all block text-left"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="font-display font-bold text-foreground leading-snug">
                                        {summary.title}
                                    </h3>
                                </div>
                                <p className="text-xs text-secondary leading-relaxed">{summary.summary}</p>
                            </LocalizedLink>
                        ))}
                    </div>
                </section>
            )}

            {/* Related Document Kits */}
            {isEn && relatedTemplates.length > 0 && (
                <section className="space-y-4 pt-4 border-t border-border text-left">
                    <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" aria-hidden="true" />
                        Related Document Kits
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {relatedTemplates.map((tpl) => {
                            const href = resolvePathForLocale(`/modelli/${tpl.slug}/`, 'en').href
                            return (
                                <LocalizedLink
                                    key={tpl.slug}
                                    href={href}
                                    locale="en"
                                    className="rounded-2xl border border-border bg-surface p-6 space-y-2 hover:border-primary transition-all block"
                                >
                                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                                        {tpl.shortTitle} · {tpl.estimatedMinutes} min
                                    </p>
                                    <h3 className="font-display font-bold text-lg text-foreground">{tpl.title}</h3>
                                    <p className="text-sm text-secondary">{tpl.summary}</p>
                                </LocalizedLink>
                            )
                        })}
                    </div>
                </section>
            )}

            {/* REVISION FOOTER (IT) */}
            {!isEn && publishedLessons.length < currentModule.lessons.length && (
                <div className="bg-amber-50/50 border-2 border-amber-100 rounded-[2.5rem] p-8 text-center shadow-sm">
                    <p className="text-sm text-amber-900/60 font-bold uppercase tracking-widest flex items-center justify-center gap-3">
                        <AlertTriangle className="w-5 h-5 text-amber-500" /> Nota sulla pubblicazione
                    </p>
                    <p className="text-sm text-amber-900/60 font-medium mt-2">
                        Alcune lezioni di questo modulo sono attualmente in fase di revisione fonti (Quality Gate) e verranno pubblicate a breve.
                    </p>
                </div>
            )}
        </Container>
    )
}
