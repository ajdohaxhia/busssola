'use client'

import { useState } from 'react'
import { Printer } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function PrintKitButton({ label }: { label: string }) {
    return (
        <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="w-4 h-4 mr-2" aria-hidden="true" /> {label}
        </Button>
    )
}

/** Le spunte valgono solo per la visita in corso: non vengono salvate né inviate. */
export function TemplateChecklist({ documents }: { documents: string[] }) {
    const [done, setDone] = useState<Record<string, boolean>>({})
    return (
        <ul className="space-y-2">
            {documents.map((d) => (
                <li key={d}>
                    <label className="flex gap-3 items-start">
                        <input
                            type="checkbox"
                            checked={!!done[d]}
                            onChange={() => setDone((s) => ({ ...s, [d]: !s[d] }))}
                            className="mt-1"
                        />
                        <span>{d}</span>
                    </label>
                </li>
            ))}
        </ul>
    )
}
