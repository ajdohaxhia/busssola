import '@/app/globals.css'
import type { Metadata, Viewport } from 'next'
import { RootDocument } from '@/components/layout/RootDocument'
import {
    CREATOR_NAME,
    DEFAULT_OG_IMAGE,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_URL,
    absoluteUrl,
} from '@/lib/seo'

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: `${SITE_NAME} — Guide pratiche su SPID, ISEE, 730, NASpI e bonus`,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    authors: [{ name: CREATOR_NAME, url: `${SITE_URL}/adelajdo-haxhiaj/` }],
    creator: CREATOR_NAME,
    publisher: SITE_NAME,
    category: 'education',
    keywords: [
        'Busssola',
        'busssola.com',
        'guida civica italia',
        'come fare ISEE',
        '730 2026 precompilato',
        'secondo acconto imposte 2026',
        'rottamazione quater 2026',
        'domanda NASpI INPS',
        'cambio residenza online ANPR',
        'come richiedere SPID gratis',
        'IT-Wallet app IO',
        'CIE carta identità elettronica',
        'riconoscere truffe phishing',
        'riscaldamento orari e regole',
    ],
    icons: {
        icon: '/icon.png',
        apple: '/icon.png',
    },
    manifest: '/manifest.json',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'default',
        title: SITE_NAME,
    },
    openGraph: {
        type: 'website',
        locale: 'it_IT',
        siteName: SITE_NAME,
        images: [
            {
                url: absoluteUrl(DEFAULT_OG_IMAGE),
                width: 1200,
                height: 630,
                alt: `${SITE_NAME}: guide civiche gratuite per procedure italiane, create da ${CREATOR_NAME}`,
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        images: [absoluteUrl(DEFAULT_OG_IMAGE)],
    },
}

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#FAFAFA' },
        { media: '(prefers-color-scheme: dark)', color: '#0B0B0C' },
    ],
    colorScheme: 'light dark',
    width: 'device-width',
    initialScale: 1,
}

export default function ItalianRootLayout({ children }: { children: React.ReactNode }) {
    return <RootDocument locale="it">{children}</RootDocument>
}
