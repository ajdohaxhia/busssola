import { HUB_METADATA_BUILDER, sectionMetadata } from '@/lib/seo'

export const metadata = sectionMetadata(HUB_METADATA_BUILDER('tips'))

export default function TipsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
