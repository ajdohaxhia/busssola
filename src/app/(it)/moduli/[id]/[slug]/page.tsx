import Link from 'next/link'
import type { Metadata } from 'next'
import { getModuleById, ALL_MODULES } from '@/data/modules/index'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import LessonReaderClient from '@/components/lessons/LessonReaderClient'
import { lessonMetadata, lessonStructuredData } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import { findLessonBySlug } from '@/lib/lessonPath'

type Params = Promise<{ id: string; slug: string }>

export const dynamicParams = false

export function generateStaticParams() {
    return ALL_MODULES.flatMap((module) =>
        module.lessons.map((lesson) => ({ id: module.id, slug: lesson.slug || lesson.id })),
    )
}

function resolve(id: string, slug: string) {
    const currentModule = getModuleById(id)
    if (!currentModule) return null
    const found = findLessonBySlug(currentModule, slug)
    return found ? { currentModule, ...found } : null
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { id, slug } = await params
    const resolved = resolve(id, slug)
    if (!resolved) return { title: 'Lezione non trovata', robots: { index: false, follow: true } }
    return lessonMetadata(resolved.currentModule, resolved.lesson)
}

export default async function LessonPage({ params }: { params: Params }) {
    const { id, slug } = await params
    const resolved = resolve(id, slug)

    if (!resolved) {
        return (
            <Container className="py-20 flex flex-col items-center justify-center text-center">
                <h1 className="text-2xl font-semibold mb-4 text-foreground">Lezione non trovata</h1>
                <Button asChild variant="outline">
                    <Link href={`/moduli/${id}/`}>Torna al modulo</Link>
                </Button>
            </Container>
        )
    }

    return (
        <>
            <JsonLd data={lessonStructuredData(resolved.currentModule, resolved.lesson, resolved.index + 1) as Record<string, unknown>} />
            <LessonReaderClient currentModule={resolved.currentModule} lessonIndex={resolved.index} />
        </>
    )
}
