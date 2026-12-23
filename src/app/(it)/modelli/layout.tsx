import { HUB_METADATA_BUILDER, sectionMetadata } from '@/lib/seo'

export const metadata = sectionMetadata(HUB_METADATA_BUILDER('modelli'))

export default function ModelliLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
