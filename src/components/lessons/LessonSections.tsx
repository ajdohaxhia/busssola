import { Building2, Clock, Euro, LifeBuoy, ListChecks, MapPin, CalendarClock, Eye, FolderLock } from 'lucide-react'
import type { Lesson } from '@/types'
import type { Locale } from '@/i18n/locales'
import { InfoBox, WarningBox } from '@/components/ui/Boxes'

/**
 * Sezioni della lezione: risposta rapida (sintesi + quando/dove/tempi/costi/ente),
 * cosa preparare, segnali e prove da conservare, a chi chiedere aiuto.
 */

const list = (v?: string[]) => (v ?? []).filter((x) => typeof x === 'string' && x.trim())

export function LessonQuickAnswer({ lesson, locale = 'it' }: { lesson: Lesson; locale?: Locale }) {
    const isEn = locale === 'en'
    const intro = lesson.synthesis || lesson.scenario || lesson.whatIsHappening
    const facts = [
        { icon: CalendarClock, label: isEn ? 'When you need it' : 'Quando serve', value: lesson.whenToDo },
        { icon: MapPin, label: isEn ? 'Where to do it' : 'Dove si fa', value: lesson.whereToDo },
        { icon: Clock, label: isEn ? 'Time needed' : 'Tempi', value: lesson.timeToComplete },
        { icon: Euro, label: isEn ? 'Costs' : 'Costi', value: lesson.estimatedCosts },
        { icon: Building2, label: isEn ? 'Reference authority' : 'Ente di riferimento', value: lesson.mainEntity },
    ].filter((f) => f.value && f.value.trim())

    if (!intro && facts.length === 0) return null

    return (
        <section aria-labelledby={`in-breve-${lesson.id}`} className="space-y-6 text-left">
            <h2 id={`in-breve-${lesson.id}`} className="text-3xl font-display font-black text-foreground tracking-tight print:text-xl">
                {isEn ? 'In brief' : 'In breve'}
            </h2>
            {lesson.question && <p className="text-lg font-semibold text-foreground">{lesson.question}</p>}
            {intro && <p className="text-lg md:text-xl text-secondary leading-relaxed">{intro}</p>}
            {facts.length > 0 && (
                <dl className="grid gap-3 sm:grid-cols-2">
                    {facts.map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex gap-3 rounded-2xl border border-border bg-surface p-4">
                            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary print:hidden" aria-hidden="true" />
                            <div>
                                <dt className="text-xs font-bold uppercase tracking-widest text-muted">{label}</dt>
                                <dd className="m-0 font-medium text-foreground">{value}</dd>
                            </div>
                        </div>
                    ))}
                </dl>
            )}
        </section>
    )
}

export function LessonWhatYouNeed({ lesson, locale = 'it' }: { lesson: Lesson; locale?: Locale }) {
    const isEn = locale === 'en'
    const items = list(lesson.whatToPrepare).length ? list(lesson.whatToPrepare) : list(lesson.whatYouNeed)
    const signs = list(lesson.warningSigns)
    const evidence = list(lesson.preserveEvidence)
    if (!items.length && !signs.length && !evidence.length) return null

    return (
        <div className="grid gap-6 text-left md:grid-cols-2 print:grid-cols-1">
            {items.length > 0 && (
                <InfoBox title={isEn ? 'What you need' : 'Cosa ti serve'} className="h-full">
                    <ul className="m-0 list-none space-y-2 p-0 pt-2">
                        {items.map((x, i) => (
                            <li key={i} className="flex gap-2">
                                <ListChecks className="mt-1 h-4 w-4 shrink-0 text-info" aria-hidden="true" /> {x}
                            </li>
                        ))}
                    </ul>
                </InfoBox>
            )}
            {signs.length > 0 && (
                <WarningBox title={isEn ? 'Signs to watch for' : 'Segnali da riconoscere'} className="h-full">
                    <ul className="m-0 list-none space-y-2 p-0 pt-2">
                        {signs.map((x, i) => (
                            <li key={i} className="flex gap-2">
                                <Eye className="mt-1 h-4 w-4 shrink-0 text-warning" aria-hidden="true" /> {x}
                            </li>
                        ))}
                    </ul>
                </WarningBox>
            )}
            {evidence.length > 0 && (
                <InfoBox title={isEn ? 'Evidence to keep' : 'Prove da conservare'} className="h-full">
                    <ul className="m-0 list-none space-y-2 p-0 pt-2">
                        {evidence.map((x, i) => (
                            <li key={i} className="flex gap-2">
                                <FolderLock className="mt-1 h-4 w-4 shrink-0 text-info" aria-hidden="true" /> {x}
                            </li>
                        ))}
                    </ul>
                </InfoBox>
            )}
        </div>
    )
}

export function LessonHelp({ lesson, locale = 'it' }: { lesson: Lesson; locale?: Locale }) {
    const isEn = locale === 'en'
    const problems = list(lesson.ifYouHaveProblems)
    const when = list(lesson.askHelpWhen)
    let who = list(lesson.whoCanHelp)
    if (!who.length) {
        const orgs = [lesson.mainEntity, ...(lesson.sources ?? []).map((s) => s.organization)]
            .filter((x): x is string => Boolean(x && x.trim()))
        who = [...new Set(orgs)].slice(0, 4)
    }
    if (!problems.length && !when.length && !who.length) return null

    return (
        <section aria-labelledby={`aiuto-${lesson.id}`} className="space-y-6 rounded-[2rem] border-2 border-border bg-surface p-8 text-left print:border-none print:p-0">
            <h3 id={`aiuto-${lesson.id}`} className="flex items-center gap-3 text-2xl font-display font-black text-foreground">
                <LifeBuoy className="h-6 w-6 text-primary print:hidden" aria-hidden="true" />{' '}
                {isEn ? 'If something goes wrong: who to ask for help' : 'Se qualcosa non va: a chi chiedere aiuto'}
            </h3>
            <div className="grid gap-6 md:grid-cols-2">
                {(problems.length > 0 || when.length > 0) && (
                    <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-widest text-muted">
                            {isEn ? 'When to ask for help' : 'Quando chiedere aiuto'}
                        </p>
                        <ul className="m-0 list-disc space-y-2 pl-5 text-secondary">
                            {[...problems, ...when].map((x, i) => <li key={i}>{x}</li>)}
                        </ul>
                    </div>
                )}
                {who.length > 0 && (
                    <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-widest text-muted">
                            {list(lesson.whoCanHelp).length
                                ? isEn
                                    ? 'Who can help you'
                                    : 'Chi può aiutarti'
                                : isEn
                                  ? 'Reference authorities'
                                  : 'Enti di riferimento'}
                        </p>
                        <ul className="m-0 list-disc space-y-2 pl-5 text-secondary">
                            {who.map((x, i) => <li key={i}>{x}</li>)}
                        </ul>
                    </div>
                )}
            </div>
            <p className="text-sm text-muted">
                {isEn
                    ? 'Always use the contact details published on the official websites of public bodies, never links or numbers received via SMS, email or chat.'
                    : 'Usa sempre i contatti pubblicati sui siti ufficiali degli enti, mai quelli ricevuti via SMS, email o chat.'}
            </p>
        </section>
    )
}
