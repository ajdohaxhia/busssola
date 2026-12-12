import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getModuleById } from '@/data/modules/index'
import { getEnglishModuleTranslation } from '@/data/en/modules'
import { EN_IT_ONLY_LESSON_SUMMARIES } from '@/data/en/pages/pathsAndSchools'
import { lessonPath } from '@/lib/lessonPath'
import type { LessonRef } from '@/data/education'
import type { Locale } from '@/i18n/locales'
import { getLessonEnSlug, getPublishedModuleEnSlug } from '@/i18n/routes'
import { LocalizedLink } from '@/components/ui/LocalizedLink'

/** Elenco di lezioni collegate, risolte in URL canonici. Le lezioni non trovate vengono saltate. */
export function LessonRefList({ refs, locale = 'it' }: { refs: LessonRef[]; locale?: Locale }) {
    const items = refs.flatMap((ref) => {
        const mod = getModuleById(ref.moduleId)
        const lesson = mod?.lessons.find((l) => l.id === ref.lessonId)
        if (!mod || !lesson) return []

        const itHref = lessonPath(mod.id, lesson)
        if (locale === 'en') {
            const modEnSlug = getPublishedModuleEnSlug(mod.id)
            const lessonEnSlug = getLessonEnSlug(mod.id, lesson.id)
            const enMod = getEnglishModuleTranslation(mod.id)
            const enLesson = enMod?.lessons[lesson.id]

            if (modEnSlug && lessonEnSlug && enLesson) {
                return [
                    {
                        key: `${mod.id}/${lesson.id}`,
                        href: `/en/guides/${modEnSlug}/${lessonEnSlug}/`,
                        itHref,
                        title: enLesson.title,
                        summary: enLesson.summary,
                        isItOnly: false,
                    },
                ]
            }

            const enFallback = EN_IT_ONLY_LESSON_SUMMARIES[`${mod.id}/${lesson.id}`]
            return [
                {
                    key: `${mod.id}/${lesson.id}`,
                    href: itHref,
                    itHref,
                    title: enFallback?.title ?? lesson.title,
                    summary: enFallback?.summary ?? lesson.summary,
                    isItOnly: true,
                },
            ]
        }

        return [
            {
                key: `${mod.id}/${lesson.id}`,
                href: itHref,
                itHref,
                title: lesson.title,
                summary: lesson.summary,
                isItOnly: false,
            },
        ]
    })

    if (!items.length) return null

    return (
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
            {items.map((item) => {
                if (locale === 'en') {
                    return (
                        <li key={item.key}>
                            <LocalizedLink
                                href={item.itHref}
                                locale="en"
                                hideItalianBadge
                                className="group flex h-full flex-col gap-1 rounded-2xl border border-border bg-surface p-4 hover:border-primary"
                            >
                                <span className="flex flex-wrap items-center gap-1.5 font-semibold text-foreground group-hover:text-primary">
                                    <span>{item.title}</span>
                                    {item.isItOnly && (
                                        <span
                                            aria-hidden="true"
                                            className="inline-flex items-center rounded border border-border bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted"
                                        >
                                            IT
                                        </span>
                                    )}
                                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                </span>
                                <span className="text-sm text-secondary">{item.summary}</span>
                                <span className="hidden text-xs text-muted print:block">busssola.com{item.href}</span>
                            </LocalizedLink>
                        </li>
                    )
                }

                return (
                    <li key={item.key}>
                        <Link href={item.href} className="group flex h-full flex-col gap-1 rounded-2xl border border-border bg-surface p-4 hover:border-primary">
                            <span className="flex items-center gap-1 font-semibold text-foreground group-hover:text-primary">
                                {item.title} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                            </span>
                            <span className="text-sm text-secondary">{item.summary}</span>
                            <span className="hidden text-xs text-muted print:block">busssola.com{item.href}</span>
                        </Link>
                    </li>
                )
            })}
        </ul>
    )
}
