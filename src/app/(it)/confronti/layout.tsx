import { HUB_METADATA_BUILDER, sectionMetadata } from '@/lib/seo'

export const metadata = sectionMetadata(HUB_METADATA_BUILDER('confronti'))

export default function ConfrontiLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
