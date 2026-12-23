import type { EnglishModuleTranslation } from '../types'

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
    lessons: {
        'alloggi-studenti-cerca': {
            id: 'alloggi-studenti-cerca',
            title: 'Student Housing',
            seoTitle: 'Student Housing in Italy: Rooms and Contracts',
            seoDescription: 'How to find a student room in Italy: halls of residence, contract types, deposits, rental scams and the tax deduction for students away from home.',
            audience: ['studenti'],
            mainEntity: 'Regional bodies for the right to study',
            summary: 'Tips for finding a room, understanding contract types and getting tax relief.',
            synthesis: 'Finding a home in Italian university cities is a challenge. There are three main routes: university residences (through a public call), merit colleges and the private market. A registered contract is essential for your safety and for tax deductions.',
            prerequisites: ['Monthly budget set', 'University enrolment certificate'],
            whenToDo: 'At least 2-3 months before lessons start (May-July is the best period).',
            doNow: [
                'Check the regional calls for places in university residences.',
                'Search specialised portals or university social groups, but beware of anyone asking for money without a viewing.',
                'Check how close it is to public transport or the university.',
                'Read the contract carefully: students can use the “Contratto Transitorio per Studenti Universitari” (temporary student lease) with regulated rent.',
                'Register the contract with Agenzia delle Entrate (it is the landlord’s job, but check that it is done).',
            ],
            steps: [
                'Check the regional calls for places in university residences.',
                'Search specialised portals or university social groups, but beware of anyone asking for money without a viewing.',
                'Check how close it is to public transport or the university.',
                'Read the contract carefully: students can use the “Contratto Transitorio per Studenti Universitari” (temporary student lease) with regulated rent.',
                'Register the contract with Agenzia delle Entrate (it is the landlord’s job, but check that it is done).',
            ],
            dontDo: [
                'Never pay deposits or “advances to hold the room” without seeing the home and the landlord in person.',
                'Do not accept off-the-books rent (in nero): you lose tax deductions and have no legal protection.',
                'Do not underestimate building charges and utilities (ask whether they are included).',
            ],
            commonErrors: [
                'Signing a contract without an early-termination clause for the student.',
                'Forgetting a hand-over report with photos of the room, so the deposit is not withheld at the end.',
                'Not checking the condition of appliances and windows during the viewing.',
            ],
            askHelpWhen: ['If the landlord does not return your deposit without a reason.', 'If you find hidden structural or mould problems.'],
            whoCanHelp: ['University housing office', 'Tenants’ unions (SUNIA and others)', 'Agenzia delle Entrate (to check registration)'],
            whereToDo: 'Listing sites, university noticeboards and DSU (right to study) offices.',
            timeToComplete: 'Several weeks of searching.',
            practicalDisclaimer: 'Rent paid by students living away from home is deductible from their parents’ taxes if the town is at least 100 km away.',
            sources: [
                { title: 'Rent deductions, including students away from home (in Italian)', organization: 'Agenzia delle Entrate', usedFor: 'Tax benefits for families.' },
                { title: 'University residences (in Italian)', organization: 'Ministry of University and Research', usedFor: 'Map of public housing.' },
            ],
            checklist: ['Budget set', 'Residence call checked', 'Room viewed', 'Contract read and signed', 'Hand-over report done'],
        },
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
                'Check whether you fall in the “No Tax Area” (ISEE below €22,000, which varies by university).',
                'Look for the PagoPA payment notice for the first instalment on the student portal.',
                'Authorise the university to retrieve the ISEE from the INPS database.',
                'Pay the instalments by the deadlines to avoid late-payment penalties.',
                'Check whether you qualify for merit refunds (for example a high average or graduating on time).',
            ],
            steps: [
                'Check whether you fall in the “No Tax Area” (ISEE below €22,000, which varies by university).',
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
                'Forgetting to submit the ISEE, so you pay the highest band (even over €3000).',
                'Thinking the study grant pays everything automatically (you often still have to pay the €16 stamp duty).',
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
            sources: [
                {
                    title: 'Erasmus+ programme',
                    organization: 'Commissione Europea',
                    usedFor: 'General programme rules',
                },
            ],
        },
        'isee-universitario': {
            id: 'isee-universitario',
            title: 'University ISEE',
            newcomersNote:
                'International students whose families earn income abroad often cannot use standard INPS DSU data alone: Italian universities and regional DSU agencies instead ask for an “ISEE Parificato” (equalised ISEE) issued by an affiliated CAF using translated and legalised family income/property certificates from your home country.',
            audience: ['studenti'],
            mainEntity: 'INPS',
            summary:
                'The income indicator needed to reduce university tuition fees and access services.',
            synthesis:
                'The University ISEE is a variant of the standard ISEE model specific to study-right benefits. It determines your contribution band (tuition fees) and access to study grants and student collaborations (150 hours).',
            prerequisites: [
                'DSU (Single Substitute Declaration) completed',
                'Codice Fiscale of every household member',
            ],
            whenToDo:
                'Usually between January and October each year, for enrolment in the following academic year.',
            doNow: [
                'Collect your household’s documents (income and assets from two years earlier).',
                'Go to the INPS website and use the “ISEE Precompilato” service to speed things up.',
                'Make sure you tick the box for “prestazioni agevolate per il diritto allo studio universitario” (subsidised benefits for university study rights).',
                'State which student the ISEE is for (the student’s Codice Fiscale).',
                'Once you have the certificate, check that the university acquires it automatically (usually via consent on the student portal).',
            ],
            steps: [
                'Collect your household’s documents (income and assets from two years earlier).',
                'Go to the INPS website and use the “ISEE Precompilato” service to speed things up.',
                'Make sure you tick the box for “prestazioni agevolate per il diritto allo studio universitario” (subsidised benefits for university study rights).',
                'State which student the ISEE is for (the student’s Codice Fiscale).',
                'Once you have the certificate, check that it states it applies to university benefits and that the university acquires it automatically (usually via consent on the student portal).',
            ],
            dontDo: [
                'Do not wait until the last day before the tuition deadline: the ISEE usually arrives within 10 working days.',
                'Do not get the household composition wrong: even if you live elsewhere, as a rule you still count with your parents.',
                'Do not submit the ordinary ISEE if the university specifically requires the one “for university benefits”.',
            ],
            commonErrors: [
                'Forgetting to enter the closing balances and average balances of all current accounts and prepaid cards.',
                'Getting the university student’s details wrong in section C of the DSU.',
                'Not updating the ISEE after significant income changes (the ISEE Corrente may be available).',
            ],
            askHelpWhen: [
                'If your parents are separated or divorced (specific household rules apply).',
                'If you are a foreign student with family abroad (you need the ISEE Parificato).',
            ],
            whoCanHelp: [
                'CAF (free ISEE service)',
                'University student registry',
                'Study Rights Office',
            ],
            whereToDo: 'Online on the INPS website or at a CAF.',
            timeToComplete: '1 hour to collect the data, 15 minutes to submit online.',
            practicalDisclaimer:
                'The ISEE expires on 31 December. Tuition deadlines vary from university to university: check the call for applications.',
            sources: [
                {
                    title: 'ISEE: how to get it and how long it takes (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Online application and timing',
                },
                {
                    title: 'ISEE for university (Decree 159/2013, Article 8, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Independent students and parents who do not live together',
                },
                {
                    title: 'Frequently asked questions on study rights (in Italian)',
                    organization: 'Ministry of University',
                    usedFor: '9,000-euro threshold for independent students',
                },
                {
                    title: 'Note on ISEE certificates with omissions at universities (in Italian)',
                    organization: 'Ministry of Labour',
                    usedFor: 'Validity of ISEE certificates with omissions',
                },
            ],
            faqs: [
                {
                    q: 'I live on my own: can I get an ISEE without my parents?',
                    a: 'Only if for at least two years you have been registered as resident away from home, in housing your family does not own, and you earn at least 9,000 euros a year from your own work. You need both: otherwise your parents are included in the ISEE too.',
                },
                {
                    q: 'My parents are separated: who is included in the ISEE?',
                    a: 'If they are legally separated or divorced and live in different homes, only the one you live with. If they were never married and do not live together, as a rule both count; this changes, for example, if a judge has ordered maintenance payments.',
                },
                {
                    q: 'Can the university refuse an ISEE with omissions or discrepancies?',
                    a: 'Not according to the Ministry of Labour: a 2020 note says it is valid and the university can only ask you for documents. Some universities, however, accept only an ISEE without omissions: read the call for applications and, if needed, file a new DSU straight away.',
                },
                {
                    q: 'Our household income has dropped: can I use the ISEE corrente for tuition fees?',
                    a: 'Yes, if you fall within the cases allowed, for example a lost job or income down by more than 25%. You usually have to send it to the university yourself, in the way and by the date set in the call.',
                },
            ],
            checklist: [
                'Average account balances collected',
                'Household income entered',
                '“Diritto allo studio” box ticked',
                'Student’s Codice Fiscale entered',
                'University authorisation checked',
            ],
        },
        'borse-studio-regionali': {
            id: 'borse-studio-regionali',
            title: 'Regional Study Grants',
            audience: ['studenti'],
            mainEntity: 'Regional study-right agencies',
            summary:
                'How to obtain financial contributions, bed places and free meals through the regional agencies.',
            synthesis:
                'Each Region has an agency (e.g. EDiSU, ER.GO, DiSCo) that manages study grants based on income (ISEE) and merit (CFU). Benefits include a cash sum, tuition exemption and subsidised access to canteens and halls of residence.',
            prerequisites: [
                'Enrolment at an Italian university',
                'University ISEE below the required threshold (usually 24-26k)',
            ],
            whenToDo:
                'Between July and September (dates vary by Region and student type: first-year or later years).',
            doNow: [
                'Find the regional study-right agency for your university.',
                'Read the current academic year’s “Bando Unico” (single call) carefully.',
                'Fill in the online application on the regional agency’s website.',
                'Attach the university ISEE (or authorise the agency to retrieve it from the INPS database).',
                'Check the provisional and final rankings regularly.',
            ],
            steps: [
                'Find the regional study-right agency for your university.',
                'Read the current academic year’s “Bando Unico” (single call) carefully.',
                'Fill in the online application on the regional agency’s website.',
                'Attach the university ISEE (or authorise the agency to retrieve it from the INPS database).',
                'Check the provisional and final rankings regularly.',
            ],
            dontDo: [
                'Do not forget to upload the matriculation number as soon as you receive it.',
                'Do not miss the deadlines: even one day late means exclusion.',
                'Do not give false information: checks are strict and require full repayment of the benefit with penalties.',
            ],
            commonErrors: [
                'Forgetting to confirm the online application (a final click is often needed after uploading).',
                'Not reaching the minimum number of CFU by the summer deadline to keep the grant.',
                'Getting the student status wrong (in sede, pendolare, fuori sede — living at home, commuting or living away).',
            ],
            askHelpWhen: [
                'If you have problems calculating the required CFU.',
                'If you are “idoneo non beneficiario” (eligible but not funded because the budget ran out).',
            ],
            whoCanHelp: [
                'Public Relations Office of the regional agency',
                'Student representatives',
                'University associations',
            ],
            whereToDo: 'The regional study-right agency’s web portal.',
            timeToComplete: '45 minutes.',
            practicalDisclaimer:
                'If you drop out or fail to earn the minimum credits within the year, you will have to repay the grant money.',
            sources: [
                {
                    title: 'University study rights (in Italian)',
                    organization: 'Ministry of University and Research',
                    usedFor: 'National legal framework.',
                },
                {
                    title: 'Official regional agency website (e.g. EDISU, in Italian)',
                    organization: 'Regional DSU Agencies',
                    usedFor: 'Details of calls and deadlines.',
                },
            ],
            checklist: [
                'Regional call read',
                'University ISEE obtained',
                'Online application submitted',
                'Required CFU checked',
                'Rankings checked',
            ],
        },
        'cv-primo-lavoro-giovani': {
            id: 'cv-primo-lavoro-giovani',
            title: 'First-Job CV',
            audience: ['studenti'],
            mainEntity: 'Ministero del Lavoro',
            summary:
                'How to make the most of your skills even if you have no specific work experience yet.',
            synthesis:
                'Your first CV should focus on education, soft skills and extracurricular experience (volunteering, sport, small jobs). It must be clean, clear and tailored to the company you send it to.',
            prerequisites: ['A professional email address (e.g. name.surname@mail.com)'],
            whenToDo:
                'Already during your final year of study or immediately after graduating.',
            doNow: [
                'Choose a readable format (Europass or a modern template on Canva).',
                'Put your contact details prominently at the top.',
                'Write a short 3-line “Profile” summarising who you are and what you are looking for.',
                'Describe your education in detail, highlighting relevant theses or projects.',
                'Add digital skills, languages (with certifications) and meaningful hobbies.',
            ],
            steps: [
                'Choose a readable format (Europass or a modern template on Canva).',
                'Put your contact details prominently at the top.',
                'Write a short 3-line “Profile” summarising who you are and what you are looking for.',
                'Describe your education in detail, highlighting relevant theses or projects.',
                'Add digital skills, languages (with certifications) and meaningful hobbies.',
            ],
            dontDo: [
                'Do not lie: lies are easily exposed in an interview.',
                'Do not send the same identical CV to 100 different companies: always tailor it.',
                'Do not go beyond 1-2 pages: recruiters have little time.',
            ],
            commonErrors: [
                'Spelling or grammar mistakes (always have someone proofread).',
                'Including an unprofessional photo (e.g. cropped from a party).',
                'Forgetting the personal-data processing consent (GDPR).',
            ],
            askHelpWhen: [
                'If you get no replies after many applications (your CV may need rewriting).',
                'If you are unsure how to describe a particular experience.',
            ],
            whoCanHelp: [
                'University Career Service',
                'Centri per l’Impiego (public employment centres, orientation service)',
                'The municipal Informagiovani (youth information desk)',
            ],
            whereToDo: 'On a computer.',
            timeToComplete: '2-3 hours for a good first version.',
            practicalDisclaimer:
                'Always accompany the CV with a short cover letter in the body of the email.',
            sources: [
                {
                    title: 'Europass: Create your CV',
                    organization: 'European Union',
                    usedFor: 'Official CV creation tool.',
                },
                {
                    title: 'Job orientation (in Italian)',
                    organization: 'Ministry of Labour',
                    usedFor: 'Tips for active job searching.',
                },
            ],
            checklist: [
                'Professional email used',
                'Education described well',
                'Soft skills included',
                'Spell check done',
                'GDPR clause included',
            ],
        },
        'stage-tirocini-guida': {
            id: 'stage-tirocini-guida',
            title: 'Internships and Traineeships',
            audience: ['studenti', 'lavoratori'],
            mainEntity: 'Ministero del Lavoro',
            summary:
                'Rights, duties and differences between a curricular internship (for university) and an extracurricular one (for work).',
            synthesis:
                'An internship is not an employment contract but a training pathway. A curricular traineeship is part of the study plan and is often unpaid. The extracurricular one is for recent graduates or unemployed people and always requires a minimum expense reimbursement.',
            prerequisites: [
                'Agreement between the promoting body (e.g. university) and the host company',
            ],
            whenToDo:
                'During your studies to earn CFU or after graduation to enter the job market.',
            doNow: [
                'Check that there is a “Progetto Formativo” (training project) signed by you, the company and the tutor.',
                'Check the maximum weekly hours (usually 40).',
                'Make sure you are covered by INAIL insurance (paid by the promoting body).',
                'Request the skills certificate at the end of the internship.',
                'If it is extracurricular, check that the expense reimbursement meets the regional minimum (e.g. 600-€800).',
            ],
            steps: [
                'Check that there is a “Progetto Formativo” (training project) signed by you, the company and the tutor.',
                'Check the maximum weekly hours (usually 40).',
                'Make sure you are covered by INAIL insurance (paid by the promoting body).',
                'Request the skills certificate at the end of the internship.',
                'If it is extracurricular, check that the expense reimbursement meets the regional minimum (e.g. 600-€800).',
            ],
            dontDo: [
                'Do not let yourself replace an employee: an intern must learn, not cover staffing shortages.',
                'Do not accept extracurricular internships with no expense reimbursement at all: it is illegal.',
            ],
            commonErrors: [
                'Not having a company tutor as a reference point.',
                'Carrying out dangerous tasks or tasks not included in the training project.',
                'Thinking an internship entitles you to paid holidays or sick leave (only agreed permits exist).',
            ],
            askHelpWhen: [
                'If the company asks you to work alone or with excessive responsibility.',
                'If the expense reimbursement is not paid.',
            ],
            whoCanHelp: [
                'University internship office',
                'Centro per l’Impiego (public employment centre)',
                'National Labour Inspectorate (for abuses)',
            ],
            whereToDo: 'Companies, public bodies or professional firms.',
            timeToComplete: 'From 2 to 6 months.',
            practicalDisclaimer:
                'An internship does not accrue pension contributions, but it counts as experience on your CV.',
            sources: [
                {
                    title: 'Internship guidelines (in Italian)',
                    organization: 'Ministry of Labour',
                    usedFor: 'National internship rules.',
                },
            ],
            checklist: [
                'Training project signed',
                'Tutor identified',
                'INAIL cover active',
                'Expense reimbursement agreed',
                'Attendance register completed',
            ],
        },
        'garanzia-giovani-orientamento': {
            id: 'garanzia-giovani-orientamento',
            title: 'Garanzia Giovani (Youth Guarantee): what is left today and who to contact',
            audience: ['studenti', 'lavoratori'],
            mainEntity: 'Ministero del Lavoro',
            summary: 'Italy’s Garanzia Giovani programme has ended. The European help for people under 30 is still there and goes through the Centro per l’Impiego.',
            synthesis: 'Italy’s “Garanzia Giovani” programme for the 2014-2020 period has ended. The European Union’s Youth Guarantee is still there: people under 30 should receive an offer of work, study, apprenticeship or traineeship within four months of finishing their studies or losing their job. In Italy the first step is the Centro per l’Impiego (job centre).',
            prerequisites: [
                'Being under 30',
                'Not working and not following studies or courses',
            ],
            whenToDo: 'As soon as you finish your studies or lose your job.',
            doNow: [
                'Make the DID, the statement that you are immediately available for work: online on the Ministry of Labour’s active-labour portal or at the Centro per l’Impiego (job centre).',
                'Make an appointment with the Centro per l’Impiego in your area.',
                'At the interview, talk about your studies, your experience and the work you are looking for. Then sign the service agreement (patto di servizio).',
                'Ask which courses, traineeships and apprenticeships are open now in your region for people under 30.',
                'If you wish, look abroad too with EURES, the European employment service.',
            ],
            steps: [
                'Make the DID, the statement that you are immediately available for work: online on the Ministry of Labour’s active-labour portal or at the Centro per l’Impiego (job centre).',
                'Make an appointment with the Centro per l’Impiego in your area.',
                'At the interview, talk about your studies, your experience and the work you are looking for. Then sign the service agreement (patto di servizio).',
                'Ask which courses, traineeships and apprenticeships are open now in your region for people under 30.',
                'If you wish, look abroad too with EURES, the European employment service.',
            ],
            dontDo: [
                'Do not pay anyone who promises to enrol you in Garanzia Giovani: the Centro per l’Impiego is free.',
                'Do not miss appointments: if you receive NASpI you can lose part of the money.',
            ],
            commonErrors: [
                'Looking for enrolment in the old programme, which has ended.',
                'Thinking it is a payment: it is help in finding work or training.',
            ],
            askHelpWhen: [
                'If after four months you have received no offer.',
                'If you cannot make the DID online.',
            ],
            whoCanHelp: [
                'Centro per l’Impiego (CPI)',
                'Accredited employment agencies',
                'Informagiovani',
            ],
            whereToDo: 'At the Centro per l’Impiego; the DID can also be made online.',
            timeToComplete: 'The offer should arrive within four months.',
            practicalDisclaimer: 'Courses, traineeships and requirements vary from region to region.',
            sources: [
                {
                    title: 'Garanzia Giovani: the 2014-2020 programme and the final report (in Italian)',
                    organization: 'Ministry of Labour and Social Policies',
                    usedFor: 'Status of the Italian programme',
                },
                {
                    title: 'Youth Guarantee: how to get help (in Italian)',
                    organization: 'EURES, European Union',
                    usedFor: 'Age, timing and where to register',
                },
                {
                    title: 'Unemployment status and the DID (Legislative Decree 150/2015, Article 19, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'First statement to make',
                },
            ],
            checklist: [
                'DID made',
                'Appointment at the Centro per l’Impiego booked',
                'Interview done',
                'Service agreement signed',
                'Course, traineeship or offer chosen',
            ],
            seoTitle: 'Garanzia Giovani in Italy: what is left of the Youth Guarantee',
            seoDescription: 'Italy’s Garanzia Giovani programme has ended. The European help for people under 30 is still there and goes through the Centro per l’Impiego.',
            faqs: [
                {
                    q: 'Does Garanzia Giovani still exist?',
                    a: 'The Italian programme does not: the Ministry of Labour published the final report on 3 August 2026. The European “Youth Guarantee” still exists and goes through public employment services.',
                },
                {
                    q: 'What can you get?',
                    a: 'An offer of work, an apprenticeship, a traineeship or a study or training course. It is not a monthly payment.',
                },
            ],
        },
    },
}
