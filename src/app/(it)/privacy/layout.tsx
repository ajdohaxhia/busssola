import { buildSeoMetadata } from '@/lib/seo'

export const metadata = buildSeoMetadata({
    title: 'Informativa sulla privacy',
    description: 'Quali dati passano da Busssola, quali cookie tecnici ci sono, cosa resta solo sul tuo dispositivo e come far valere i tuoi diritti.',
    path: '/privacy/',
})

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
