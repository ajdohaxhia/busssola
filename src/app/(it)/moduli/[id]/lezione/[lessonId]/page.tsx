import Link from 'next/link'
import type { Metadata } from 'next'
import { getModuleById, ALL_MODULES } from '@/data/modules/index'
import { absoluteUrl } from '@/lib/seo-core'
import { lessonPathByIndex } from '@/lib/lessonPath'

/**
 * Pagina-ponte per i vecchi URL numerici `/moduli/{id}/lezione/{n}/`.
 * Il redirect 301 vero è in public/_redirects; questa pagina copre gli host che servono
 * il file statico prima dei redirect: noindex, canonical e meta refresh verso l'URL parlante.
 */

type Params = Promise<{ id: string; lessonId: string }>

export const dynamicParams = false

export function generateStaticParams() {
    return ALL_MODULES.flatMap((module) =>
        module.lessons.map((_, index) => ({ id: module.id, lessonId: String(index + 1) })),
    )
}

function target(id: string, lessonId: string) {
    const currentModule = getModuleById(id)
    if (!currentModule) return { path: '/moduli/', title: 'Guide' }
    const index = Number.parseInt(lessonId, 10) - 1
    const lesson = currentModule.lessons[index]
    return lesson
        ? { path: lessonPathByIndex(currentModule, index), title: lesson.title }
        : { path: `/moduli/${currentModule.id}/`, title: currentModule.title }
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
