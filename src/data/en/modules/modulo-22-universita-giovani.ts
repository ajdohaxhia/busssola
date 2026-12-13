import type { EnglishModuleTranslation } from '../types'

const held = (id: string, title: string, reason: string) => ({
    id,
    title,
    summary:
        'Currently available only in Italian while the official page referenced in the lesson is replaced with a working link.',
    reason,
})

export const EN_MODULO_22: EnglishModuleTranslation = {
    id: 'modulo-22-universita-giovani',
    title: 'University and Young People',
    subtitle: 'Tuition fees, study breaks and Erasmus paperwork',
    description:
        'How university tuition works, what changes between suspension and withdrawal, and the documents to prepare before an Erasmus+ study period.',
    seoTitle: 'University in Italy: Fees, Study Breaks and Erasmus',
    seoDescription:
        'How tuition fees and the no-tax area work, the difference between suspending and withdrawing from a course, and the Erasmus Learning Agreement.',
    mainEntity: 'Università / Commissione Europea',
    topProcedures: ['Paying university tuition', 'Suspending or withdrawing from studies', 'Erasmus paperwork'],
    italianOnlyLessons: {
        'isee-universitario': held(
            'isee-universitario',
            'University ISEE',
            'Source https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.50088.isee-precompilato.html returns HTTP 404.',
        ),
        'borse-studio-regionali': held(
            'borse-studio-regionali',
            'Regional Study Grants',
            'Source https://www.mur.gov.it/it/aree-tematiche/universita/studenti/diritto-allo-studio-universitario returns HTTP 404.',
        ),
        'alloggi-studenti-cerca': held(
            'alloggi-studenti-cerca',
            'Student Housing',
            'Source https://www.agenziaentrate.gov.it/portale/web/guest/schede/agevolazioni/detrazioni-spese-affitto-studenti-fuori-sede returns HTTP 404.',
        ),
        'cv-primo-lavoro-giovani': held(
            'cv-primo-lavoro-giovani',
            'First-Job CV',
            'Source https://www.anpal.gov.it/ is unreachable (no HTTP response on repeated attempts).',
        ),
        'stage-tirocini-guida': held(
            'stage-tirocini-guida',
            'Internships and Traineeships',
            'Source https://www.lavoro.gov.it/temi-e-priorita/politiche-attive-del-lavoro/Pagine/Tirocini.aspx returns HTTP 404.',
        ),
        'garanzia-giovani-orientamento': held(
            'garanzia-giovani-orientamento',
            'Youth Guarantee',
            'Source https://www.anpal.gov.it/garanzia-giovani is unreachable (no HTTP response on repeated attempts).',
        ),
    },
    lessons: {
        'tasse-universitarie-guida': {
            id: 'tasse-universitarie-guida',
            title: 'University Tuition Fees',
            seoTitle: 'University Tuition Fees: Instalments and No-Tax Area',
            seoDescription:
                'How tuition is split between stamp duty, the regional study fee and the university contribution based on ISEE, and when refunds apply.',
            audience: ['studenti'],
            mainEntity: 'Università',
            summary: 'How instalments, the “no tax area” and merit refunds work.',
            synthesis:
                'University tuition has three parts: stamp duty, the regional fee for the right to study, and the university’s annual all-in contribution (calculated on the ISEE).',
            prerequisites: ['A valid university ISEE'],
            whenToDo: 'Usually three deadlines: October (enrolment), January (second instalment) and May (third instalment).',
            doNow: [
                'Check whether you fall in the “No Tax Area” (ISEE below 22.000€, which varies by university).',
                'Look for the PagoPA payment notice for the first instalment on the student portal.',
                'Authorise the university to retrieve the ISEE from the INPS database.',
                'Pay the instalments by the deadlines to avoid late-payment penalties.',
                'Check whether you qualify for merit refunds (for example a high average or graduating on time).',
            ],
            steps: [
                'Check whether you fall in the “No Tax Area” (ISEE below 22.000€, which varies by university).',
                'Look for the PagoPA payment notice for the first instalment on the student portal.',
                'Authorise the university to retrieve the ISEE from the INPS database.',
                'Pay the instalments by the deadlines to avoid late-payment penalties.',
                'Check whether you qualify for merit refunds (for example a high average or graduating on time).',
            ],
            dontDo: [
                'Do not forget to pay the regional fee: without it you cannot sit exams, even if you paid the rest.',
                'Do not wait until the last day: the PagoPA system can take 24h to tell the university about the payment.',
            ],
            commonErrors: [
                'Forgetting to submit the ISEE, so you pay the highest band (even over 3000€).',
                'Thinking the study grant pays everything automatically (you often still have to pay the 16€ stamp duty).',
            ],
            askHelpWhen: [
                'If the fee calculation on the portal looks wrong compared with your ISEE.',
                'If you face sudden financial difficulty (ask for extra instalments or a hardship bonus).',
            ],
            whoCanHelp: ['University fees office', 'Student registry', 'CAF (for ISEE errors)'],
            whereToDo: 'The university student portal.',
            timeToComplete: '5 minutes to pay.',
            practicalDisclaimer:
                'Many universities refund the regional fee to students who win a study grant.',
            checklist: [
                'University ISEE acquired',
                'Correct income band',
                'First instalment and stamp duty paid',
                'Later deadlines in the calendar',
                'Regional fee checked',
            ],
            faqs: [
                {
                    q: '“University Tuition Fees”: when is it needed?',
                    a: 'Usually three deadlines: October (enrolment), January (second instalment) and May (third instalment).',
                },
                {
                    q: '“University Tuition Fees”: where do I do it?',
                    a: 'The university student portal.',
                },
                {
                    q: '“University Tuition Fees”: how long does it take?',
                    a: 'Approximate time: 5 minutes to pay.',
                },
                {
                    q: '“University Tuition Fees”: what is the commonest mistake to avoid?',
                    a: 'Forgetting to submit the ISEE, so you pay the highest band (even over 3000€).',
                },
            ],
            sources: [
                {
                    title: 'Student contribution',
                    organization: 'Ministero dell’Università',
                    usedFor: 'No Tax Area rules',
                },
            ],
        },
        'rinuncia-sospensione-studi': {
            id: 'rinuncia-sospensione-studi',
            title: 'Withdrawing or Suspending Studies',
            seoTitle: 'Withdrawing or Suspending University Studies',
            seoDescription:
                'What changes between an irrevocable withdrawal and a temporary suspension for health, maternity or work, and how to avoid unpaid fee debts.',
            audience: ['studenti'],
            mainEntity: 'Università',
            summary: 'What to do if you decide to stop your university course temporarily or for good.',
            synthesis:
                'Withdrawal is an irrevocable act that closes your academic career. Suspension (or interruption) instead “freezes” your studies for health, maternity or work reasons, so you do not pay fees for that period.',
            prerequisites: ['No outstanding payments from previous years'],
            whenToDo: 'When you can no longer follow the course, or want to change degree programme completely.',
            doNow: [
                'Decide whether suspension (temporary) or withdrawal (final) suits you.',
                'Download the withdrawal form from your university website.',
                'Pay the stamp duty required to close the procedure.',
                'Hand back the university record book (if it is still paper).',
                'If you want to start again elsewhere, ask for a transfer instead of withdrawal (so you do not lose the exams you passed).',
            ],
            steps: [
                'Decide whether suspension (temporary) or withdrawal (final) suits you.',
                'Download the withdrawal form from your university website.',
                'Pay the stamp duty required to close the procedure.',
                'Hand back the university record book (if it is still paper).',
                'If you want to start again elsewhere, ask for a transfer instead of withdrawal (so you do not lose the exams you passed).',
            ],
            dontDo: [
                'Do not simply stop paying fees: you would stay “pending” and build up debts and penalties for years.',
                'Do not withdraw if you plan to resume the same course within a year: use suspension.',
            ],
            commonErrors: [
                'Thinking withdrawal cancels previous debts (they must be paid anyway).',
                'Losing rights to the study grant (withdrawal often means returning the current year’s grant).',
            ],
            askHelpWhen: [
                'If you want to know how many exams would be recognised in a new course.',
                'If the suspension is due to serious health reasons (special protections apply).',
            ],
            whoCanHelp: ['Student registry', 'Orientation office (for re-orientation)', 'Student representatives'],
            whereToDo: 'Student registry or online desk.',
            timeToComplete: '30 minutes for the procedure, plus administrative time to close it.',
            practicalDisclaimer:
                'Withdrawal does not prevent a future new enrolment, even in the same course.',
            checklist: [
                'Form downloaded',
                'Previous debts settled',
                'Stamp duty paid',
                'Certificate of exams taken requested (before withdrawal)',
                'Record book handed back',
            ],
            faqs: [
                {
                    q: '“Withdrawing or Suspending Studies”: when is it needed?',
                    a: 'When you can no longer follow the course, or want to change degree programme completely.',
                },
                {
                    q: '“Withdrawing or Suspending Studies”: where do I do it?',
                    a: 'Student registry or online desk.',
                },
                {
                    q: '“Withdrawing or Suspending Studies”: how long does it take?',
                    a: 'Approximate time: 30 minutes for the procedure, plus administrative time to close it.',
                },
                {
                    q: '“Withdrawing or Suspending Studies”: what is the commonest mistake to avoid?',
                    a: 'Thinking withdrawal cancels previous debts (they must be paid anyway).',
                },
            ],
            sources: [
                {
                    title: 'Student administrative guide',
                    organization: 'Università degli Studi',
                    usedFor: 'Examples of withdrawal procedures',
                },
            ],
        },
        'erasmus-documenti-base': {
            id: 'erasmus-documenti-base',
            title: 'Erasmus: Basic Documents',
            seoTitle: 'Erasmus+ Documents: Learning Agreement and Insurance',
            seoDescription:
                'What to prepare before an Erasmus study period: Learning Agreement signed by both universities, financial agreement, health card and language test.',
            audience: ['studenti'],
            mainEntity: 'Università / Unione Europea',
            summary: 'Everything to prepare before leaving for a study period abroad.',
            synthesis:
                'Erasmus+ lets you study at another European university. The hardest part is the paperwork: the Learning Agreement must be approved before departure to guarantee exam recognition.',
            prerequisites: ['Winning your university’s Erasmus call', 'Certified language skills'],
            whenToDo: 'At least 3-6 months before departure (as soon as the rankings are published).',
            doNow: [
                'Fill in the Learning Agreement (LA) with the foreign exams and their Italian equivalents.',
                'Sign the financial mobility agreement to receive the grant.',
                'Request the European Health Insurance Card (TEAM), valid for the whole period.',
                'Check that your identity card is valid for travel abroad.',
                'Take the OLS (Online Linguistic Support) language test required by the EU.',
            ],
            steps: [
                'Fill in the Learning Agreement (LA) with the foreign exams and their Italian equivalents.',
                'Sign the financial mobility agreement to receive the grant.',
                'Request the European Health Insurance Card (TEAM), valid for the whole period.',
                'Check that your identity card is valid for travel abroad.',
                'Take the OLS (Online Linguistic Support) language test required by the EU.',
            ],
            dontDo: [
                'Do not leave without the LA signed by BOTH universities: your exams may not be recognised.',
                'Do not forget to take out supplementary health insurance if the destination country requires it.',
            ],
            commonErrors: [
                'Getting the CFU calculation wrong: always check the conversion tables (ECTS).',
                'Forgetting the “Certificate of Arrival” as soon as you arrive (it blocks the grant payment).',
                'Not checking the expiry date of your identity document.',
            ],
            askHelpWhen: [
                'If the host university does not answer your emails.',
                'If you need to change the chosen exams after arrival (the “Changes to LA” procedure).',
            ],
            whoCanHelp: [
                'International relations / Erasmus office',
                'The degree programme’s academic coordinator',
                'The local ESN (Erasmus Student Network)',
            ],
            whereToDo: 'Your university’s Erasmus office and online portals.',
            timeToComplete: 'Several hours to fill in the study plans.',
            practicalDisclaimer:
                'The Erasmus grant is a contribution; it almost never covers 100% of living costs abroad.',
            checklist: [
                'Learning Agreement approved',
                'Financial agreement signed',
                'TEAM checked',
                'Valid identity document',
                'OLS test completed',
            ],
            faqs: [
                {
                    q: '“Erasmus: Basic Documents”: when is it needed?',
                    a: 'At least 3-6 months before departure (as soon as the rankings are published).',
                },
                {
                    q: '“Erasmus: Basic Documents”: where do I do it?',
                    a: 'Your university’s Erasmus office and online portals.',
                },
                {
                    q: '“Erasmus: Basic Documents”: how long does it take?',
                    a: 'Approximate time: several hours to fill in the study plans.',
                },
                {
                    q: '“Erasmus: Basic Documents”: what is the commonest mistake to avoid?',
                    a: 'Getting the CFU calculation wrong: always check the conversion tables (ECTS).',
                },
            ],
            sources: [
                {
                    title: 'Erasmus+ programme',
                    organization: 'Commissione Europea',
                    usedFor: 'General programme rules',
                },
            ],
        },
    },
}
