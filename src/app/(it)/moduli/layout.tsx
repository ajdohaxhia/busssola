import { HUB_METADATA_BUILDER, sectionMetadata } from '@/lib/seo'

export const metadata = sectionMetadata(HUB_METADATA_BUILDER('moduli'))

export default function ModuliLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
