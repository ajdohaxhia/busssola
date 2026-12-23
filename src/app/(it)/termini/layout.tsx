import { buildSeoMetadata } from '@/lib/seo'

export const metadata = buildSeoMetadata({
    title: "Termini d'uso",
    description: 'Chi gestisce Busssola, cosa puoi aspettarti dalle guide, come puoi usare i testi e chi risponde degli errori.',
    path: '/termini/',
})

export default function TerminiLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
