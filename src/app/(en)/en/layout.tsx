import '@/app/globals.css'
import type { Metadata, Viewport } from 'next'
import { RootDocument } from '@/components/layout/RootDocument'
import {
    CREATOR_NAME,
    DEFAULT_OG_IMAGE,
    SITE_DESCRIPTION_EN,
    SITE_NAME,
    SITE_URL,
    absoluteUrl,
} from '@/lib/seo'

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: `${SITE_NAME} — Practical guides to Italy in English`,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION_EN,
    applicationName: SITE_NAME,
    authors: [{ name: CREATOR_NAME, url: `${SITE_URL}/adelajdo-haxhiaj/` }],
    creator: CREATOR_NAME,
    publisher: SITE_NAME,
    category: 'education',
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
        locale: 'en_GB',
        siteName: SITE_NAME,
        images: [
            {
                url: absoluteUrl(DEFAULT_OG_IMAGE),
                width: 1200,
                height: 630,
                alt: `${SITE_NAME}: free guides to Italian documents, rights and digital safety, created by ${CREATOR_NAME}`,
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

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
    return <RootDocument locale="en">{children}</RootDocument>
}
