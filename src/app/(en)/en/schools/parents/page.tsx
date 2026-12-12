import type { Metadata } from 'next'
import { EDUCATION_REVIEWED_AT } from '@/data/education'
import { EN_PARENTS_GUIDE } from '@/data/en/pages/pathsAndSchools'
import { STATIC_ROUTES } from '@/i18n/routes'
import { buildSeoMetadata } from '@/lib/seo'
import { ParentGuidePageView } from '@/components/pages/SchoolsViews'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_PARENTS_GUIDE.seoTitle,
    description: EN_PARENTS_GUIDE.seoDescription,
    path: STATIC_ROUTES.schoolsParents.en,
    locale: 'en',
    keywords: [
        'parent guide Italy',
        'first smartphone children',
        'parental controls Italy',
        'cyberbullying Law 71/2017',
        'online safety children',
    ],
    modifiedTime: EDUCATION_REVIEWED_AT,
    section: 'Schools',
})

export default function EnglishParentGuidePage() {
    return <ParentGuidePageView locale="en" />
}
