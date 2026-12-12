import type { EnglishModuleTranslation } from '../types'

export const EN_BUSTA_PAGA: EnglishModuleTranslation = {
    id: 'busta-paga',
    title: 'Understanding Your Italian Payslip',
    subtitle: 'Gross annual pay (RAL), net salary, INPS contributions and IRPEF withholdings',
    description:
        'Essential English guide to reading the core pay lines on an Italian payslip (busta paga).',
    seoTitle: 'How to understand your Italian payslip: RAL, IRPEF & INPS',
    seoDescription:
        'Quick 10-minute guide to reading an Italian payslip (busta paga): spotting gross annual salary (RAL), IRPEF tax deductions, INPS social security contributions and net pay.',
    mainEntity: 'INPS (National Social Security Institute)',
    topProcedures: ['Core lines on your monthly Italian payslip'],
    lessons: {
        'busta-paga-basi': {
            id: 'busta-paga-basi',
            title: 'Core lines on your monthly payslip',
            seoTitle: 'Core lines on an Italian payslip: RAL, net salary, IRPEF & INPS',
            seoDescription:
                'How to check RAL (gross annual pay), IRPEF tax deductions, INPS social security contributions and overtime on an Italian payslip in 10 minutes.',
            audience: ['workers'],
            mainEntity: 'INPS',
            summary:
                'Understanding what RAL, net pay, tax deductions and social contributions mean is essential for every employee in Italy.',
            prerequisites: [
                'Paper or PDF monthly payslip (busta paga)',
            ],
            whatToPrepare: [
                'Your employment contract',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '10 minutes',
            steps: [
                'Locate your RAL (Retribuzione Annua Lorda — gross annual salary)',
                'Check income tax deductions (IRPEF — personal income tax)',
                'Check INPS social security and pension contributions',
                'Review variable pay items (overtime hours and expense reimbursements)',
                'Compare your net pay on the slip with the agreed salary and bank transfer',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To read further official information on Italian social security contributions.',
                    beforeOpening: ['Codice Fiscale'],
                },
            ],
            commonErrors: [
                'Confusing gross pay with net take-home pay',
                'Failing to check IRPEF tax deductions',
            ],
            dontDo: [
                'Do not assume every payslip is always free of calculation errors',
            ],
            ifYouHaveProblems: [
                'Contact your HR department or an authorised payroll consultant (Consulente del Lavoro)',
            ],
            checklist: [
                'RAL gross annual pay checked',
                'Net salary verified',
                'Social contributions checked',
            ],
            faqs: [
                {
                    q: 'What is RAL?',
                    a: 'Gross annual remuneration before income tax and social security contributions.',
                },
                {
                    q: '“Core lines on your monthly payslip”: how long does it take?',
                    a: 'Indicative time: 10 minutes.',
                },
                {
                    q: '“Core lines on your monthly payslip”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“Core lines on your monthly payslip”: what is the most common mistake to avoid?',
                    a: 'Confusing gross salary with net take-home salary.',
                },
            ],
            sources: [
                {
                    title: 'INPS Official Portal (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Italian social security contribution rules',
                },
            ],
            newcomersNote:
                'This module covers personal income taxation and payroll deductions; Busssola does not provide personalised financial or tax advice. Verify individual tax codes, deductions and regional IRPEF surcharges in your employer’s payroll breakdown or with an authorised CAF.',
        },
    },
}
