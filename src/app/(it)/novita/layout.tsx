import { HUB_METADATA_BUILDER, sectionMetadata } from '@/lib/seo'

export const metadata = sectionMetadata(HUB_METADATA_BUILDER('novita'))

export default function NovitaLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
