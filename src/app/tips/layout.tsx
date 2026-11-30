import { buildSeoMetadata, HUB_METADATA_BUILDER, SITE_NAME } from '@/lib/seo'

const hubMeta = buildSeoMetadata(HUB_METADATA_BUILDER('tips'))

export const metadata = {
    ...hubMeta,
    title: {
        default: 'Life hacks civici e trucchi pratici',
        template: `%s | ${SITE_NAME}`,
    },
}

export default function TipsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
