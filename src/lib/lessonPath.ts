/**
 * URL canonici delle lezioni.
 *
 * Dal 30 novembre 2026 ogni lezione vive su un URL parlante:
 *   /moduli/{id-modulo}/{slug-lezione}/
 * I vecchi URL numerici `/moduli/{id-modulo}/lezione/{n}/` restano solo come
 * redirect 301 (public/_redirects, generato da scripts/build-site-artifacts.ts)
 * e come pagine-ponte noindex con canonical verso il nuovo indirizzo.
 *
 * Questo file non importa dati: può essere usato da componenti client, script e sitemap.
 */

type LessonRef = { id: string; slug?: string }
type ModuleRef = { id: string; lessons: LessonRef[] }

export function lessonPath(moduleId: string, lesson: LessonRef): string {
    return `/moduli/${moduleId}/${lesson.slug || lesson.id}/`
}

/** Vecchio URL numerico (1-based), usato solo per redirect e pagine-ponte. */
export function legacyLessonPath(moduleId: string, lessonNumber: number): string {
    return `/moduli/${moduleId}/lezione/${lessonNumber}/`
}

export function lessonPathByIndex(module: ModuleRef, index: number): string {
    const lesson = module.lessons[index]
    return lesson ? lessonPath(module.id, lesson) : `/moduli/${module.id}/`
}

export function findLessonBySlug<M extends ModuleRef>(module: M, slug: string) {
    const index = module.lessons.findIndex((lesson) => (lesson.slug || lesson.id) === slug)
    return index === -1 ? null : { lesson: module.lessons[index] as M['lessons'][number], index }
}
