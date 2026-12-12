import { buildSeoMetadata, HUB_METADATA_BUILDER, SITE_NAME } from '@/lib/seo'

const meta = buildSeoMetadata(HUB_METADATA_BUILDER('confronti'))

export const metadata = {
    ...meta,
    title: {
        default: `${HUB_METADATA_BUILDER('confronti').title}`,
        template: `%s | ${SITE_NAME}`,
    },
}

export default function ConfrontiLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
