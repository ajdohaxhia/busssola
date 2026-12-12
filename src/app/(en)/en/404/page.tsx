import type { Metadata } from 'next'
import { NotFoundView } from '@/components/layout/NotFoundView'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Page not found',
    description: 'The requested English page on Busssola could not be found.',
    path: STATIC_ROUTES.notFound404.en,
    locale: 'en',
    noIndex: true,
})

export default function English404Page() {
    return <NotFoundView locale="en" />
}
