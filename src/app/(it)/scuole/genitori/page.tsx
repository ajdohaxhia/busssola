import { EDUCATION_REVIEWED_AT } from '@/data/education'
import { buildSeoMetadata } from '@/lib/seo'
import { ParentGuidePageView } from '@/components/pages/SchoolsViews'

const PAGE_TITLE = 'Guida per genitori: figli, smartphone e sicurezza online per età'

const baseMetadata = buildSeoMetadata({
    title: PAGE_TITLE,
    description:
        'Cosa fare a 6–10, 11–13 e 14–17 anni: impostazioni, conversazioni, segnali di allarme e cosa fare subito in caso di cyberbullismo, ricatti, adescamento o spese impreviste. Gratuita e stampabile.',
    path: '/scuole/genitori/',
    keywords: ['guida genitori', 'primo smartphone', 'parental control', 'cyberbullismo genitori', 'sicurezza online figli'],
    modifiedTime: EDUCATION_REVIEWED_AT,
    section: 'Scuole',
})

// Il layout di /scuole fissa un titolo proprio: qui il brand va aggiunto esplicitamente.
export const metadata = { ...baseMetadata, title: { absolute: `${PAGE_TITLE} | Busssola` } }

export default function ParentGuidePage() {
    return <ParentGuidePageView locale="it" />
}
