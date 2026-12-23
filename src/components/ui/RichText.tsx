import { Fragment } from 'react'
import { LocalizedLink } from '@/components/ui/LocalizedLink'

const LINK = 'font-semibold text-primary underline underline-offset-4'

/** Testo con `[etichetta](/percorso-italiano/)` e `**grassetto**`: i percorsi interni seguono la lingua della pagina. */
export function RichText({ text }: { text: string }) {
    return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
        if (link) {
            const [, label, href] = link
            if (href.startsWith('/')) {
                return (
                    <LocalizedLink key={i} href={href} className={LINK}>
                        {label}
                    </LocalizedLink>
                )
            }
            const external = href.startsWith('http')
            return (
                <a key={i} href={href} className={LINK} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {label}
                </a>
            )
        }
        if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
        return <Fragment key={i}>{part}</Fragment>
    })
}
