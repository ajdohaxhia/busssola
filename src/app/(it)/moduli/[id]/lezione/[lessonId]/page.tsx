import Link from 'next/link'
import type { Metadata } from 'next'
import { getModuleById, ALL_MODULES } from '@/data/modules/index'
import { LEGACY_LESSON_PATHS } from '@/data/seo/legacyLessonPaths'
import { absoluteUrl } from '@/lib/seo-core'
import { lessonPath } from '@/lib/lessonPath'
import { resolveRetiredPath } from '@/lib/retiredPages'

/**
 * Pagina-ponte per i vecchi URL numerici `/moduli/{id}/lezione/{n}/`.
 * Il redirect 301 vero è in public/_redirects; questa pagina copre gli host che servono
 * il file statico prima dei redirect: noindex, canonical e meta refresh verso l'URL parlante.
 * I numeri vengono dall'elenco congelato il 19 dicembre 2026 (src/data/seo/legacyLessonPaths.ts):
 * le lezioni tolte portano alla pagina che le ha sostituite.
 */

type Params = Promise<{ id: string; lessonId: string }>

export const dynamicParams = false

export function generateStaticParams() {
    // Solo i moduli che esistono ancora: per quelli tolti bastano i redirect di public/_redirects.
    return Object.entries(LEGACY_LESSON_PATHS)
        .filter(([id]) => getModuleById(id))
        .flatMap(([id, paths]) => paths.map((_, index) => ({ id, lessonId: String(index + 1) })))
}

const LESSON_TITLES = new Map(
    ALL_MODULES.flatMap((module) => module.lessons.map((lesson) => [lessonPath(module.id, lesson), lesson.title] as const)),
)

function target(id: string, lessonId: string) {
    const currentModule = getModuleById(id)
    if (!currentModule) return { path: '/moduli/', title: 'Guide' }
    const legacyPath = LEGACY_LESSON_PATHS[id]?.[Number.parseInt(lessonId, 10) - 1]
    const path = legacyPath ? resolveRetiredPath(legacyPath) : `/moduli/${currentModule.id}/`
    return { path, title: LESSON_TITLES.get(path) ?? currentModule.title }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { id, lessonId } = await params
    const { path, title } = target(id, lessonId)
    return {
        title: { absolute: `${title} | Busssola` },
        alternates: { canonical: absoluteUrl(path) },
        robots: { index: false, follow: true },
    }
}

export default async function LegacyLessonRedirect({ params }: { params: Params }) {
    const { id, lessonId } = await params
    const { path, title } = target(id, lessonId)

    return (
        <>
            <meta httpEquiv="refresh" content={`0;url=${path}`} />
            <div className="py-20 text-center space-y-4">
                <p className="text-secondary">Questa guida ha un nuovo indirizzo.</p>
                <p>
                    <Link href={path} className="font-semibold text-primary underline underline-offset-4">
                        Vai a «{title}»
                    </Link>
                </p>
            </div>
        </>
    )
}
