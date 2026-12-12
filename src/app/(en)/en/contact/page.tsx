import type { Metadata } from 'next'
import { ContactPageView } from '@/components/pages/ContactPageView'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Contact Busssola',
    description:
        'Get in touch with Busssola about schools, accessibility, privacy, corrections or English translation feedback.',
    path: STATIC_ROUTES.contact.en,
    locale: 'en',
    keywords: ['contact Busssola', 'Busssola email', 'Italian civic guide support'],
})

export default function EnglishContactPage() {
    return <ContactPageView locale="en" />
}
