'use client'

import { motion, useScroll, useSpring } from 'framer-motion'
import { triggerConfetti } from '@/lib/confetti'
import { toast } from 'sonner'
import { Module, Lesson } from '@/types'
import { AlertTriangle, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Clock, Copy, ExternalLink, Printer, Users } from 'lucide-react'

import { useGameStore } from '@/store/useGameStore'
import { ReadingWidth } from '@/components/ui/ReadingWidth'
import { Button } from '@/components/ui/Button'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { ALL_MODULES } from '@/data/modules/index'
import { OFFICIAL_SOURCES } from '@/data/officialSources'
import { InfoBox, WarningBox, DontDoBox } from '@/components/ui/Boxes'
import { lessonPath, lessonPathByIndex } from '@/lib/lessonPath'
import { displayModuleTitle } from '@/lib/moduleTitle'
import { formatAudience } from '@/lib/audience'
import { LessonQuickAnswer, LessonWhatYouNeed, LessonHelp } from '@/components/lessons/LessonSections'
import type { Locale } from '@/i18n/locales'
import { EN_OFFICIAL_SOURCE_LABELS, type LocalizedLesson } from '@/data/en/types'
import { getEnglishModuleTranslation } from '@/data/en/modules'

interface LessonReaderClientProps {
    currentModule: Module
    lessonIndex: number
    locale?: Locale
    localizedLesson?: LocalizedLesson
    publishedLessonIds?: string[]
}

const EN_CATEGORY_NAMES: Record<string, string> = {
    documenti: 'Documents',
    casa: 'Housing',
    lavoro: 'Work',
    soldi: 'Money & tax',
    bonus: 'Benefits',
    immigrazione: 'Immigration',
    sanita: 'Healthcare',
    famiglia: 'Family',
    scuola: 'School',
    sicurezza: 'Security',
    truffe: 'Scams',
    privacy: 'Privacy',
    emergenze: 'Emergencies',
    consumatori: 'Consumers',
    mobilita: 'Mobility',
    universita: 'University',
    anziani: 'Older adults',
    disabilita: 'Disability',
    'casa-digitale': 'Smart home',
    giustizia: 'Justice',
}

export default function LessonReaderClient({
    currentModule,
    lessonIndex,
    locale = 'it',
    localizedLesson,
    publishedLessonIds,
}: LessonReaderClientProps) {
    const isEn = locale === 'en'
    const { completeLesson, completeModule } = useGameStore()

    const { scrollYProgress } = useScroll()
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    })

    const basePublishedLessons = currentModule.lessons.filter(
        (l) => l.status === 'published' && l.qualityGatePassed,
    )
    const publishedLessons =
        isEn && publishedLessonIds
            ? basePublishedLessons.filter((l) => publishedLessonIds.includes(l.id))
            : basePublishedLessons

    const currentLesson: LocalizedLesson =
        localizedLesson ?? (currentModule.lessons[lessonIndex] as Lesson)

    const publishedIndex = publishedLessons.findIndex((l) => l.id === currentLesson.id) + 1
    const totalPublished = publishedLessons.length
    const isLastLesson = publishedIndex === totalPublished

    if (currentLesson.status !== 'published' || !currentLesson.qualityGatePassed) {
        return (
            <div className="flex flex-1 items-center justify-center py-20">
                <div className="max-w-md space-y-4 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-warning-bg text-warning">
                        <AlertTriangle className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h1 className="text-2xl font-display font-semibold text-foreground">
                        {isEn ? 'Guide under review' : 'Lezione in fase di revisione'}
                    </h1>
                    <p className="text-secondary">
                        {isEn
                            ? 'This guide has not yet passed quality checks and is currently being verified against official institutional sources.'
                            : 'Questa lezione non ha ancora superato i controlli di qualità e non è al momento disponibile al pubblico. Stiamo verificando le fonti istituzionali.'}
                    </p>
                    <Button asChild className="mt-2">
                        <LocalizedLink href={`/moduli/${currentModule.id}/`} locale={locale}>
                            {isEn ? 'Back to module' : 'Torna al modulo'}
                        </LocalizedLink>
                    </Button>
                </div>
            </div>
        )
    }

    const prevPublished = publishedIndex > 1 ? publishedLessons[publishedIndex - 2] : undefined
    const nextPublished = !isLastLesson ? publishedLessons[publishedIndex] : undefined
    const prevPath = prevPublished
        ? lessonPathByIndex(currentModule, currentModule.lessons.findIndex((l) => l.id === prevPublished.id))
        : undefined
    const nextPath = nextPublished
        ? lessonPathByIndex(currentModule, currentModule.lessons.findIndex((l) => l.id === nextPublished.id))
        : undefined
    const enModule = isEn ? getEnglishModuleTranslation(currentModule.id) : undefined
    const lessonTitle = (lessonId: string, fallback: string) =>
        enModule?.lessons[lessonId]?.title ?? enModule?.italianOnlyLessons?.[lessonId]?.title ?? fallback
    const moduleTitle = enModule?.title ?? displayModuleTitle(currentModule.title)

    // Il link porta alla lezione successiva; qui segniamo solo i progressi.
    const markCompleted = () => {
        completeLesson(currentModule.id, currentLesson.id)
        toast.success(isEn ? 'Guide completed!' : 'Lezione Completata!', {
            position: 'top-center',
            duration: 2000,
        })
        if (isLastLesson) {
            completeModule(currentModule.id)
            triggerConfetti()
        }
    }

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
        toast.success(isEn ? 'Link copied to clipboard' : 'Link copiato negli appunti')
    }

    const categoryBadgeLabel = isEn
        ? EN_CATEGORY_NAMES[currentModule.category ?? ''] ?? currentModule.category?.replace('-', ' ')
        : currentModule.category?.replace('-', ' ')

    const steps = currentLesson.steps || currentLesson.doNow || []
    const checklist = currentLesson.checklist || []

    return (
        <div className="pb-8 text-left print:pb-0 print:bg-white">
            {/* Avanzamento della lettura, subito sotto la barra in alto */}
            <motion.div
                className="fixed top-16 left-0 right-0 z-40 h-0.5 origin-left bg-accent print:hidden"
                style={{ scaleX }}
                aria-hidden="true"
            />

            <ReadingWidth className="space-y-10 pt-6 md:pt-8 print:space-y-6 print:pt-0">
                <Breadcrumbs
                    className="print:hidden"
                    items={[
                        { label: isEn ? 'Guides' : 'Guide', href: '/moduli/' },
                        { label: moduleTitle, href: `/moduli/${currentModule.id}/` },
                        { label: currentLesson.title, href: lessonPath(currentModule.id, currentLesson) },
                    ]}
                />

                {/* Titolo */}
                <header className="space-y-4">
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted print:hidden">
                        <span className="font-semibold capitalize text-accent">{categoryBadgeLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{isEn ? `Guide ${publishedIndex} of ${totalPublished}` : `Guida ${publishedIndex} di ${totalPublished}`}</span>
                    </p>
                    <h1 className="text-3xl md:text-5xl font-display font-semibold leading-[1.1] tracking-tight text-foreground text-balance print:text-3xl">
                        {currentLesson.title}
                    </h1>
                    <p className="text-lg md:text-xl text-secondary leading-relaxed print:text-base">{currentLesson.summary}</p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted print:hidden">
                        <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-4 w-4" aria-hidden="true" /> {currentLesson.estimatedMinutes} min
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Users className="h-4 w-4" aria-hidden="true" /> {formatAudience(currentLesson.audience, isEn ? 'en' : 'it')}
                        </span>
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-1.5 rounded-md px-1 hover:text-foreground"
                        >
                            <Printer className="h-4 w-4" aria-hidden="true" /> {isEn ? 'Print guide' : 'Stampa guida'}
                        </button>
                    </div>
                    {isEn && (
                        <p className="rounded-lg border border-border bg-surface px-4 py-2 text-xs text-muted print:block">
                            This is a courtesy translation. The official Italian sources prevail.
                        </p>
                    )}
                </header>

                {/* Avvisi in cima */}
                {(currentLesson.practicalDisclaimer || currentLesson.emergencyLevel === 'sos') && (
                    <div className="space-y-3">
                        {currentLesson.practicalDisclaimer && (
                            <WarningBox title={isEn ? 'Warning' : 'Attenzione'}>{currentLesson.practicalDisclaimer}</WarningBox>
                        )}
                        {currentLesson.emergencyLevel === 'sos' && (
                            <DontDoBox title={isEn ? 'SOS Emergency' : 'Urgenza SOS'}>
                                {isEn
                                    ? 'This situation requires immediate action. Follow the steps below and contact authorities if needed.'
                                    : 'Questa situazione richiede azione immediata. Segui i passaggi sotto e contatta le autorità se necessario.'}
                            </DontDoBox>
                        )}
                    </div>
                )}

                <LessonQuickAnswer lesson={currentLesson} locale={locale} />

                {currentLesson.prerequisites && currentLesson.prerequisites.length > 0 && (
                    <InfoBox title={isEn ? 'Before you start' : 'Prima di iniziare'}>
                        <ul className="m-0 list-disc space-y-1.5 pl-5">
                            {currentLesson.prerequisites.map((p, i) => (
                                <li key={i}>{p}</li>
                            ))}
                        </ul>
                    </InfoBox>
                )}

                <LessonWhatYouNeed lesson={currentLesson} locale={locale} />

                {isEn && currentLesson.newcomersNote && (
                    <InfoBox title="For newcomers to Italy">
                        <p className="m-0">{currentLesson.newcomersNote}</p>
                    </InfoBox>
                )}

                {/* Passi */}
                <section aria-labelledby="come-fare" className="space-y-4">
                    <h2 id="come-fare" className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground print:text-xl">
                        {isEn ? 'How to do it, step by step' : 'Come fare, passo dopo passo'}
                    </h2>
                    <ol className="m-0 list-none space-y-3 p-0">
                        {steps.map((step, i) => (
                            <li
                                key={i}
                                id={`step-${i + 1}`}
                                className="flex gap-4 rounded-xl border border-border bg-surface p-4 md:p-5 print:border-none print:p-0"
                            >
                                <span
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background print:h-6 print:w-6 print:text-xs"
                                    aria-hidden="true"
                                >
                                    {i + 1}
                                </span>
                                <p className="m-0 pt-1 text-base md:text-lg leading-relaxed text-foreground">{step}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* Link ufficiali */}
                {currentLesson.officialLinksV2 && currentLesson.officialLinksV2.length > 0 && (
                    <section className="space-y-4">
                        <h3 className="flex items-center gap-2 text-xl md:text-2xl font-display font-semibold text-foreground print:text-lg">
                            <ExternalLink className="h-5 w-5 text-accent print:hidden" aria-hidden="true" />
                            {isEn ? 'Official useful links' : 'Link utili ufficiali'}
                        </h3>
                        <div className="grid gap-3">
                            {currentLesson.officialLinksV2.map((ol, i) => {
                                const source = OFFICIAL_SOURCES[ol.sourceId]
                                if (!source) return null
                                const enLabels = isEn ? EN_OFFICIAL_SOURCE_LABELS[ol.sourceId] : undefined
                                const label = enLabels?.name || ol.label || source.name
                                const ente = enLabels?.ente || ol.ente || source.ente
                                const url = ol.url || source.url
                                const beforeOpening = (ol.beforeOpening ?? []).filter((b) => b && b.trim())
                                return (
                                    <div key={i} className="rounded-xl border border-border bg-surface p-4 md:p-5 print:p-3">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="text-xs font-semibold text-accent">{ente}</p>
                                                <h4 className="font-semibold leading-snug text-foreground">{label}</h4>
                                            </div>
                                            <button
                                                type="button"
                                                aria-label={isEn ? 'Copy official link' : 'Copia link ufficiale'}
                                                title={isEn ? 'Copy official link' : 'Copia link ufficiale'}
                                                onClick={() => copyToClipboard(url)}
                                                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-secondary hover:text-foreground print:hidden"
                                            >
                                                <Copy className="h-4 w-4" aria-hidden="true" />
                                            </button>
                                        </div>
                                        {ol.useWhen && <p className="mt-2 text-sm leading-relaxed text-secondary">{ol.useWhen}</p>}
                                        {beforeOpening.length > 0 && (
                                            <div className="mt-3 flex flex-wrap items-center gap-1.5 print:hidden">
                                                <span className="mr-1 text-xs text-muted">
                                                    {isEn ? 'What you need before opening:' : 'Cosa serve prima:'}
                                                </span>
                                                {beforeOpening.map((b, j) => (
                                                    <span key={j} className="rounded-md border border-border bg-background px-2 py-0.5 text-xs text-foreground">
                                                        {b}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        <a
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-4 inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-semibold text-background hover:bg-primary-hover print:hidden"
                                        >
                                            {isEn ? 'Open the official site (in Italian)' : 'Apri il sito ufficiale'}
                                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                        </a>
                                        <div className="hidden print:block text-xs font-mono text-primary mt-2">URL: {url}</div>
                                    </div>
                                )
                            })}
                        </div>
                    </section>
                )}

                {/* Errori comuni e cosa non fare */}
                {((currentLesson.commonErrors?.length ?? 0) > 0 || (currentLesson.dontDo?.length ?? 0) > 0) && (
                    <div className="grid gap-4 md:grid-cols-2 print:grid-cols-1">
                        {currentLesson.commonErrors && currentLesson.commonErrors.length > 0 && (
                            <WarningBox title={isEn ? 'Common mistakes' : 'Errori comuni'} className="h-full">
                                <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm">
                                    {currentLesson.commonErrors.map((error, i) => (
                                        <li key={i}>{error}</li>
                                    ))}
                                </ul>
                            </WarningBox>
                        )}
                        {currentLesson.dontDo && currentLesson.dontDo.length > 0 && (
                            <DontDoBox title={isEn ? 'What NOT to do' : 'Cosa NON fare'} className="h-full">
                                <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm">
                                    {currentLesson.dontDo.map((action, i) => (
                                        <li key={i}>{action}</li>
                                    ))}
                                </ul>
                            </DontDoBox>
                        )}
                    </div>
                )}

                <LessonHelp lesson={currentLesson} locale={locale} />

                {/* Checklist finale */}
                {checklist.length > 0 && (
                    <section className="rounded-xl border border-border bg-surface p-5 md:p-6 print:border-none print:p-0">
                        <h3 className="flex items-center gap-2 text-xl md:text-2xl font-display font-semibold text-foreground print:text-lg">
                            <CheckCircle2 className="h-5 w-5 text-success print:hidden" aria-hidden="true" />
                            {isEn ? 'Final checklist' : 'Checklist finale'}
                        </h3>
                        <p className="mt-1 text-sm text-muted">
                            {isEn
                                ? 'Make sure you have completed each step before closing your application.'
                                : 'Assicurati di aver completato ogni punto per chiudere la pratica.'}
                        </p>
                        <ul className="m-0 mt-4 list-none space-y-2.5 p-0">
                            {checklist.map((item, i) => (
                                <li key={i} className="flex gap-3 text-foreground">
                                    <span className="mt-0.5 h-5 w-5 shrink-0 rounded border-2 border-border" aria-hidden="true" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {/* Domande frequenti */}
                {currentLesson.faqs && currentLesson.faqs.length > 0 && (
                    <section className="space-y-2">
                        <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                            {isEn ? 'Frequently Asked Questions' : 'Domande Frequenti'}
                        </h3>
                        <div className="divide-y divide-border">
                            {currentLesson.faqs.map((faq, i) => (
                                <div key={i} className="space-y-1.5 py-4">
                                    <h4 className="font-semibold leading-snug text-foreground">{faq.q}</h4>
                                    <p className="m-0 leading-relaxed text-secondary">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Termini del glossario */}
                {currentLesson.relatedGlossaryTerms && currentLesson.relatedGlossaryTerms.length > 0 && (
                    <section className="space-y-3 print:hidden">
                        <h3 className="text-lg font-display font-semibold text-foreground">
                            {isEn ? 'Key terms to know' : 'Termini da conoscere'}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {currentLesson.relatedGlossaryTerms.map((term, i) => (
                                <LocalizedLink
                                    href={`/glossario?query=${term}`}
                                    locale={locale}
                                    key={i}
                                    className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-sm text-foreground hover:border-foreground/40"
                                >
                                    {term} <ArrowRight className="h-3 w-3 text-muted" aria-hidden="true" />
                                </LocalizedLink>
                            ))}
                        </div>
                    </section>
                )}

                {/* Guide collegate */}
                {currentLesson.relatedLessons && currentLesson.relatedLessons.length > 0 && (
                    <section className="space-y-3 print:hidden">
                        <h3 className="text-lg font-display font-semibold text-foreground">
                            {isEn ? 'You may also need' : 'Potrebbe servirti anche'}
                        </h3>
                        <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
                            {currentLesson.relatedLessons.map((relatedId) => {
                                const relatedModule = ALL_MODULES.find((m) => m.lessons.some((l) => l.id === relatedId))
                                const relatedLesson = relatedModule?.lessons.find((l) => l.id === relatedId)
                                if (!relatedLesson || !relatedModule) return null
                                const enRelMod = isEn ? getEnglishModuleTranslation(relatedModule.id) : undefined
                                const enRelLesson = enRelMod?.lessons[relatedId]
                                const enItalOnly = enRelMod?.italianOnlyLessons?.[relatedId]
                                const modLabel = enRelMod?.title ?? displayModuleTitle(relatedModule.title)
                                const lessonLabel = enRelLesson?.title ?? enItalOnly?.title ?? relatedLesson.title

                                return (
                                    <li key={relatedId}>
                                        <LocalizedLink
                                            href={lessonPath(relatedModule.id, relatedLesson)}
                                            locale={locale}
                                            className="group block h-full rounded-lg border border-border bg-surface p-3.5 hover:border-foreground/30"
                                        >
                                            <span className="block text-xs text-muted">{modLabel}</span>
                                            <span className="block font-medium leading-snug text-foreground group-hover:underline underline-offset-4">
                                                {lessonLabel}
                                            </span>
                                        </LocalizedLink>
                                    </li>
                                )
                            })}
                        </ul>
                    </section>
                )}

                {/* Lezione precedente / successiva */}
                <nav
                    aria-label={isEn ? 'Guides in this module' : 'Lezioni di questo modulo'}
                    className="grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2 print:hidden"
                >
                    {prevPublished && prevPath ? (
                        <LocalizedLink
                            href={prevPath}
                            locale={locale}
                            className="group flex min-w-0 items-center gap-3 rounded-lg border border-border p-4 hover:border-foreground/30"
                        >
                            <ChevronLeft className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
                            <span className="min-w-0">
                                <span className="block text-xs text-muted">{isEn ? 'Previous' : 'Precedente'}</span>
                                <span className="block truncate font-medium text-foreground group-hover:underline underline-offset-4">
                                    {lessonTitle(prevPublished.id, prevPublished.title)}
                                </span>
                            </span>
                        </LocalizedLink>
                    ) : (
                        <span className="hidden sm:block" />
                    )}
                    {nextPublished && nextPath ? (
                        <LocalizedLink
                            href={nextPath}
                            locale={locale}
                            onClick={markCompleted}
                            className="group flex min-w-0 items-center justify-end gap-3 rounded-lg bg-foreground p-4 text-right text-background hover:bg-primary-hover"
                        >
                            <span className="min-w-0">
                                <span className="block text-xs text-background/70">{isEn ? 'Next Step' : 'Prossimo Passo'}</span>
                                <span className="block truncate font-semibold">{lessonTitle(nextPublished.id, nextPublished.title)}</span>
                            </span>
                            <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                        </LocalizedLink>
                    ) : (
                        <LocalizedLink
                            href={`/moduli/${currentModule.id}/`}
                            locale={locale}
                            onClick={markCompleted}
                            className="flex items-center justify-center gap-2 rounded-lg bg-success p-4 font-semibold text-white hover:opacity-90"
                        >
                            {isEn ? 'Module Completed' : 'Modulo Completato'}
                            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        </LocalizedLink>
                    )}
                </nav>

                {/* Fonti, revisione e avvertenze */}
                <footer className="space-y-4 border-t border-border pt-6 text-sm text-muted">
                    <div className="flex flex-wrap gap-2">
                        {currentLesson.sources.map((source, i) => (
                            <a
                                key={i}
                                href={source.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-md border border-border px-2.5 py-1 text-xs hover:border-foreground/30 hover:text-foreground"
                            >
                                {isEn ? `Source: ${source.organization} (in Italian)` : `Fonte: ${source.organization}`}
                            </a>
                        ))}
                    </div>
                    <p className="text-xs">
                        {isEn ? `Last Reviewed: ${currentLesson.lastReviewedAt}` : `Ultima Revisione: ${currentLesson.lastReviewedAt}`}
                    </p>
                    <div className="space-y-2 text-xs leading-relaxed">
                        {isEn ? (
                            <>
                                {currentLesson.category === 'sanita' && (
                                    <p>
                                        Purely educational and informational content. It does not constitute a medical diagnosis or psychotherapeutic treatment. In the event of acute psychological distress or emergencies, contact 112 or Telefono Amico (02 2327 2327).
                                    </p>
                                )}
                                {currentLesson.category === 'soldi' && (
                                    <p>
                                        Busssola’s content is formulated for educational and informational purposes and does not in any way constitute personalised financial advice pursuant to Italy’s Consolidated Law on Finance (TUF). Before making investment decisions, assess your risk profile or consult an independent adviser registered with OCF.
                                    </p>
                                )}
                                <p>
                                    Busssola is an independent civic guide and does not replace official Italian Public Administration counters or professional legal assistance. This is a courtesy translation; the official Italian sources prevail.
                                </p>
                            </>
                        ) : (
                            <p>Busssola non è un sito ufficiale della Pubblica Amministrazione. Questa guida ha scopo informativo. Verifica sempre le procedure sui portali ufficiali prima di intraprendere azioni legali, fiscali o amministrative.</p>
                        )}
                    </div>
                </footer>
            </ReadingWidth>
        </div>
    )
}
