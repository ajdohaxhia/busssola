import type { EnglishNewsTranslation } from './types'

export const EN_NEWS_PART2: Record<string, EnglishNewsTranslation> = {
    'rimborsi-irpef-modello-redditi-2026-tempi-accredito-controlli-agenzia-entrate': {
        title: 'IRPEF refunds with the Redditi 2026 return: payment calendar, preventive checks and giving your IBAN to the Revenue Agency',
        summary: 'For taxpayers who filed a Redditi 2026 return showing a refund and have no withholding employer, the Revenue Agency starts processing and checks. Refunds to a bank or postal account are paid in batches between November and early 2027: automatic preventive checks above 4,000 euros, and how to give your IBAN online.',
        body: [
            'Correction of 23 December 2026: people who have not given an IBAN receive the refund by a Poste Italiane cheque, not by a Banca d’Italia money order.',
            'With the ordinary filing deadline for the 2026 Redditi Persone Fisiche return now past, the Revenue Agency has started the computer processing and checks of the tax credits resulting from the return (section RX). This mainly concerns self-employed workers, freelancers, people on fixed-term contracts and unemployed people with no withholding employer at the time of the adjustment.',
            'Unlike refunds from a Modello 730 filed with an employer (paid directly in the payslip or pension slip in the summer), refunds handled by the tax authorities are processed centrally and paid by transfer to the bank or postal account given by the taxpayer. For returns with no inconsistencies and an IBAN already validated, the first payments start in December 2026; for returns filed close to the deadline, or where the IBAN is added later, payment is completed between February and May 2027.',
            'The Revenue Agency applies automatic preventive checks under art. 5(3-bis) of Legislative Decree 175/2014 to refunds above 4,000 euros or showing risk elements (for example large building-work deductions or substantial changes from the data sent by withholding agents). In these cases payment is suspended for as long as the document checks require (six months at most).',
            'Taxpayers who have not yet given their bank details can do so at any time on their own in the authenticated area of agenziaentrate.gov.it. Without an IBAN, the refund arrives by a Poste Italiane cheque sent by registered post: cash it at a post office or pay it into your own account within 60 days of the issue date.',
        ],
        whatChanged: [
            'Processing of tax refunds from the Redditi 2026 return has started',
            'Payment calendar: first credits in December 2026 for people whose IBAN is already registered',
            'Anti-fraud filters and preventive document checks active for credits above 4,000 euros',
            'The online service for linking your IBAN on the Revenue Agency portal is fully available',
        ],
        whoIsAffected: 'Individuals, professionals, and seasonal workers or people with no withholding employer who have a tax credit in section RX of the Redditi 2026 return.',
        whatToDo: [
            'Log in to the private area of agenziaentrate.gov.it with SPID, CIE or the Carta Nazionale dei Servizi',
            'Go to “Servizi” > “Rimborsi” > “Comunicazione IBAN” and check that the IBAN entered is active and in your name or joint name',
            'Check the “Cassetto Fiscale” section to follow the progress of the refund (“in liquidazione”, “mandato emesso” or “sospeso per controlli”)',
            'If you receive a request for documents through CIVIS or the notifications inbox, send the receipts promptly to unblock payment',
        ],
    },
}
