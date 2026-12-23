import { FileText } from 'lucide-react'
import { TemplatesCatalogClient } from '@/components/templates/TemplatesCatalogClient'
import { PageHeader } from '@/components/ui/PageHeader'
import { CIVIC_TEMPLATES } from '@/data/templates'

export default function ModelliPage() {
    const items = CIVIC_TEMPLATES.map(
        ({ slug, title, shortTitle, summary, category, estimatedMinutes, officialEntity }) => ({
            slug,
            title,
            shortTitle,
            summary,
            category,
            estimatedMinutes,
            officialEntity,
        }),
    )

    return (
        <div className="space-y-10 py-8">
            <PageHeader
                badge="Modelli"
                icon={FileText}
                title="Kit documentali, non moduli ufficiali"
                description="Liste di documenti e passi per 730, ISEE, NASpI, SPID, residenza e altre pratiche. Ogni kit cita fonti istituzionali. Non sono PDF dell’INPS o dell’Agenzia delle Entrate."
            />
            <TemplatesCatalogClient items={items} />
        </div>
    )
}
