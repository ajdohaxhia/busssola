import { SITE_NAME } from '@/lib/seo'

export const metadata = {
    title: {
        default: 'Catalogo guide pratiche e procedure',
        template: `%s | ${SITE_NAME}`,
    },
    description: 'Guide passo-passo su SPID, CIE, ISEE, 730, NASpI, cambio residenza, bonus, truffe e sicurezza digitale. Procedure pubbliche italiane con fonti ufficiali.',
    alternates: { canonical: 'https://busssola.com/moduli/' },
}

export default function ModuliLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
