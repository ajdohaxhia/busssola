import { themeInitScript } from '@/lib/theme'
import type { Metadata, Viewport } from 'next'
import { Inter, Fraunces } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'
import { AppShell } from '@/components/layout/AppShell'
import { JsonLd } from '@/components/seo/JsonLd'
import {
  buildSeoMetadata,
  CREATOR_NAME,
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  siteStructuredData,
} from '@/lib/seo'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  ...buildSeoMetadata({
    title: 'Dal dubbio alla pratica ufficiale',
    description: SITE_DESCRIPTION,
    path: '/',
    keywords: [
      'come fare ISEE',
      '730 2026 precompilato',
      'secondo acconto imposte 2026',
      'rottamazione quater 2026',
      'domanda NASpI INPS',
      'cambio residenza online ANPR',
      'come richiedere SPID gratis',
      'IT-Wallet app IO',
      'CIE carta identità elettronica',
      'guida civica italia',
      'riconoscere truffe phishing',
      'riscaldamento orari e regole',
    ],
  }),
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Guide pratiche su SPID, ISEE, 730, NASpI e bonus`,
    template: `%s | ${SITE_NAME}`
  },
  authors: [{ name: CREATOR_NAME, url: `${SITE_URL}/adelajdo-haxhiaj/` }],
  creator: CREATOR_NAME,
  publisher: SITE_NAME,
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: SITE_NAME
  }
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it" className={cn(inter.variable, fraunces.variable, "scroll-smooth")} suppressHydrationWarning>
      <head>
        {/* Applica il tema prima del rendering, senza flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="author" content={CREATOR_NAME} />
        <meta name="image" content={`${SITE_URL}${DEFAULT_OG_IMAGE}`} />
        <meta name="geo.region" content="IT" />
        <meta name="geo.placename" content="Italia" />
        <meta name="language" content="Italian" />
        <meta name="format-detection" content="telephone=no, address=no, email=no" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Busssola — Novità civiche verificate"
          href={`${SITE_URL}/feed.xml`}
        />
        <JsonLd data={siteStructuredData} />
      </head>
      <body className="bg-background text-foreground min-h-screen flex flex-col font-sans antialiased selection:bg-foreground selection:text-background">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-foreground focus:text-background focus:rounded-lg focus:font-semibold">
            Salta al contenuto principale
        </a>
        <AppShell>
            <div id="main-content" className="flex-1 flex flex-col outline-none" tabIndex={-1}>
                {children}
            </div>
        </AppShell>
      </body>
    </html>
  )
}
