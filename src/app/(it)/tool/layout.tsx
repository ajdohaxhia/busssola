import { buildSeoMetadata, HUB_METADATA_BUILDER, SITE_NAME } from '@/lib/seo'

const meta = buildSeoMetadata(HUB_METADATA_BUILDER('tool'))

export const metadata = {
    ...meta,
    title: {
        default: `${HUB_METADATA_BUILDER('tool').title}`,
        template: `%s | ${SITE_NAME}`,
    },
}

export default function ToolLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
