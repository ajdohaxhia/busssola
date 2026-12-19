'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

type FaqItem = { q: string; a: string }

export function FaqAccordionClient({ faqs }: { faqs: FaqItem[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <div className="max-w-3xl mx-auto divide-y divide-border rounded-xl border border-border bg-surface">
            {faqs.map((faq, i) => {
                const open = openIndex === i
                return (
                    <div key={i}>
                        <button
                            type="button"
                            onClick={() => setOpenIndex(open ? null : i)}
                            className="w-full flex items-center justify-between gap-4 p-4 md:p-5 text-left hover:bg-surface-muted transition-colors"
                            aria-expanded={open}
                            aria-controls={`faq-answer-${i}`}
                        >
                            <span className={cn('font-semibold leading-snug', open ? 'text-accent' : 'text-foreground')}>{faq.q}</span>
                            <span
                                className={cn(
                                    'shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors',
                                    open ? 'bg-foreground border-foreground text-background' : 'border-border text-secondary',
                                )}
                                aria-hidden="true"
                            >
                                {open ? <Minus size={16} /> : <Plus size={16} />}
                            </span>
                        </button>
                        <div
                            id={`faq-answer-${i}`}
                            className={cn('overflow-hidden transition-all duration-300 ease-in-out', open ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0')}
                        >
                            <p className="px-4 md:px-5 pb-5 text-secondary leading-relaxed">{faq.a}</p>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
