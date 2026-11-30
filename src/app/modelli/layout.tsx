import { buildSeoMetadata, HUB_METADATA_BUILDER, SITE_NAME } from '@/lib/seo'

const hubMeta = buildSeoMetadata(HUB_METADATA_BUILDER('modelli'))

export const metadata = {
    ...hubMeta,
    title: {
        default: 'Modelli e kit documentali Italia',
        template: `%s | ${SITE_NAME}`,
    },
}

export default function ModelliLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
