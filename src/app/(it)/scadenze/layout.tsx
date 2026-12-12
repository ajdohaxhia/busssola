import { buildSeoMetadata, HUB_METADATA_BUILDER, SITE_NAME } from '@/lib/seo'

const meta = buildSeoMetadata(HUB_METADATA_BUILDER('scadenze'))

export const metadata = {
    ...meta,
    title: {
        default: `${HUB_METADATA_BUILDER('scadenze').title}`,
        template: `%s | ${SITE_NAME}`,
    },
}

export default function ScadenzeLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
