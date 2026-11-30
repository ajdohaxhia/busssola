import { buildSeoMetadata, HUB_METADATA_BUILDER, SITE_NAME } from '@/lib/seo'

const hubMeta = buildSeoMetadata(HUB_METADATA_BUILDER('novita'))

export const metadata = {
    ...hubMeta,
    title: {
        default: 'Novità civiche 2026: scadenze e truffe',
        template: `%s | ${SITE_NAME}`,
    },
}

export default function NovitaLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
