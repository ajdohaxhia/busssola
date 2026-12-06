'use client'

import { Printer } from 'lucide-react'

export function PrintButton({ label = 'Stampa o salva in PDF' }: { label?: string }) {
    return (
        <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary print:hidden"
        >
            <Printer className="h-4 w-4" aria-hidden="true" /> {label}
        </button>
    )
}
