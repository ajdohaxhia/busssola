'use client'

import { Printer } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function PrintIconButton({ label }: { label: string }) {
    return (
        <Button variant="ghost" size="icon" onClick={() => window.print()} aria-label={label} title={label} className="h-9 w-9 shrink-0 rounded-md">
            <Printer className="h-4 w-4" aria-hidden="true" />
        </Button>
    )
}
