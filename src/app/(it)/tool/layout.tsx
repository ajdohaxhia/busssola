import { HUB_METADATA_BUILDER, sectionMetadata } from '@/lib/seo'

export const metadata = sectionMetadata(HUB_METADATA_BUILDER('tool'))

export default function ToolLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
