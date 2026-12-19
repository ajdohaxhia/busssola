'use client'

import type { ReactNode } from 'react'
import { Toaster } from 'sonner'
import { Header } from '@/components/ui/Header'
import { Footer } from '@/components/ui/Footer'
import { SOSButton } from '@/components/ui/SOSButton'

/**
 * Struttura comune a tutte le pagine, guide comprese: stessa barra in alto, stesso footer.
 * Il pannello SOS non ha più un pulsante fisso sopra i contenuti: si apre dal pulsante SOS della barra.
 */
export function AppShell({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <Toaster position="top-center" richColors />
            <main className="flex-1 relative flex flex-col pt-16">
                <div className="flex-1 flex flex-col mx-auto w-full max-w-7xl px-4 pb-16 md:px-6 lg:px-8">{children}</div>
            </main>
            <Footer />
            <SOSButton />
        </div>
    )
}
