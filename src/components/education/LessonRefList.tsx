import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getModuleById } from '@/data/modules/index'
import { lessonPath } from '@/lib/lessonPath'
import type { LessonRef } from '@/data/education'

/** Elenco di lezioni collegate, risolte in URL canonici. Le lezioni non trovate vengono saltate. */
export function LessonRefList({ refs }: { refs: LessonRef[] }) {
    const items = refs.flatMap((ref) => {
        const mod = getModuleById(ref.moduleId)
        const lesson = mod?.lessons.find((l) => l.id === ref.lessonId)
        return mod && lesson ? [{ href: lessonPath(mod.id, lesson), title: lesson.title, summary: lesson.summary }] : []
    })
    if (!items.length) return null
    return (
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
            {items.map((item) => (
                <li key={item.href}>
                    <Link href={item.href} className="group flex h-full flex-col gap-1 rounded-2xl border border-border bg-surface p-4 hover:border-primary">
                        <span className="flex items-center gap-1 font-semibold text-foreground group-hover:text-primary">
                            {item.title} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </span>
                        <span className="text-sm text-secondary">{item.summary}</span>
                        <span className="hidden text-xs text-muted print:block">busssola.com{item.href}</span>
                    </Link>
                </li>
            ))}
        </ul>
    )
}
