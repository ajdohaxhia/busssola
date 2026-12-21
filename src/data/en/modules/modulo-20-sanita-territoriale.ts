import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_20: EnglishModuleTranslation = {
    id: 'modulo-20-sanita-territoriale',
    title: 'Local Healthcare & Italy’s National Health Service (SSN)',
    subtitle: 'Family doctors, Electronic Health Record, e-prescriptions, CUP bookings, 116117 and local clinics',
    description:
        'Practical English guides to Italy’s public health system (SSN): registering with a family doctor (MMG) or paediatrician, using the FSE Electronic Health Record, electronic prescriptions (NRE), exemptions, CUP appointments, Guardia Medica, 116117, Consultori and mental-health centres.',
    seoTitle: 'Healthcare in Italy (SSN): GP, Electronic Health Record & CUP',
    seoDescription:
        'Clear English guides to Italy’s National Health Service (SSN): choosing a GP or paediatrician, Electronic Health Record (FSE), e-prescriptions, ticket exemptions, CUP bookings, Guardia Medica and 116117.',
    mainEntity: 'Ministry of Health / ASL (Local Health Authority)',
    topProcedures: [
        'Choosing or changing your SSN family doctor (MMG)',
        'Accessing your Electronic Health Record (FSE)',
        'Booking SSN specialist visits through CUP',
        'Out-of-hours care (Guardia Medica & 116117)',
    ],
    relatedTemplateSlugs: [],
    lessons: {
        'scelta-revoca-medico': {
            id: 'scelta-revoca-medico',
            title: 'Choosing or changing your family doctor (GP)',
            seoTitle: 'How to choose or change a family doctor (MMG) in Italy',
            seoDescription:
                'How to pick or switch your SSN Medico di Medicina Generale (GP) online via your regional health portal or ASL counter in 10 minutes.',
            audience: ['residents & citizens'],
            mainEntity: 'ASL (local public health authority)',
            summary:
                'How to select or switch your registered SSN family doctor (Medico di Medicina Generale) or paediatrician.',
            synthesis:
                'Your Medico di Medicina Generale (MMG — SSN family doctor / GP) is your first point of contact with Italy’s National Health Service (SSN). Every eligible resident is entitled to choose one among doctors with open patient lists in their local health district, online or at an ASL counter.',
            prerequisites: [
                'Active enrolment in Italy’s National Health Service (SSN)',
                'Valid Tessera Sanitaria (Italian Health Insurance Card)',
            ],
            whenToDo:
                'When you move address, when your doctor retires or whenever you wish to switch doctors for personal reasons.',
            doNow: [
                'Log in to your Region’s health portal (for instance Fascicolo Sanitario Elettronico — FSE).',
                'Browse the list of available doctors and check their surgery opening hours.',
                'Confirm your choice online with one click (requires SPID or CIE).',
                'Alternatively, attend your local ASL / ATS “Scelta e Revoca” (Choose & Change) desk in person.',
                'Print or save your new provisional health registration slip.',
            ],
            steps: [
                'Log in to your Region’s health portal (for instance Fascicolo Sanitario Elettronico — FSE).',
                'Browse the list of available doctors and check their surgery opening hours.',
                'Confirm your choice online with one click (requires SPID or CIE).',
                'Alternatively, attend your local ASL / ATS “Scelta e Revoca” (Choose & Change) desk in person.',
                'Print or save your new provisional health registration slip.',
            ],
            dontDo: [
                'Do not leave yourself without an assigned family doctor: a registered GP is needed for NHS prescriptions and sick-leave certificates.',
                'Do not forget your identity documents if visiting an ASL desk in person.',
                'Do not pick a doctor too far from home if travelling easily is an issue.',
            ],
            commonErrors: [
                'Trying to select a doctor who has already reached their maximum patient list quota (massimale).',
                'Assuming registration updates instantaneously everywhere (some regions take 24–48 hours for IT systems to sync).',
                'Confusing your daytime family doctor (GP) with out-of-hours Guardia Medica.',
            ],
            askHelpWhen: [
                'If the regional online portal fails to recognise your details.',
                'If you need temporary GP cover because you are staying away from home for study or work.',
            ],
            whoCanHelp: [
                'Local ASL “Scelta e Revoca” office',
                'Local health authority URP (Public Relations Office)',
                'Participating pharmacies (available in several Italian regions)',
            ],
            whereToDo: 'Online on your regional health portal or at local ASL offices.',
            timeToComplete: '10 minutes online, 1 hour at the counter.',
            practicalDisclaimer:
                'If you are unhappy with your chosen doctor, you can switch to another available GP even the very next day.',
            checklist: [
                'Tessera Sanitaria to hand',
                'SPID or CIE login ready',
                'List of doctors with open lists checked',
                'Selection submitted',
                'New registration slip saved',
            ],
            faqs: [
                {
                    q: '“Choosing or changing your family doctor (GP)”: when is this needed?',
                    a: 'When you move address, when your doctor retires or whenever you wish to switch doctors for personal reasons.',
                },
                {
                    q: '“Choosing or changing your family doctor (GP)”: where do you do it?',
                    a: 'Online on your regional health portal or at local ASL offices.',
                },
                {
                    q: '“Choosing or changing your family doctor (GP)”: how long does it take?',
                    a: 'Indicative timing: 10 minutes online, 1 hour at the counter.',
                },
                {
                    q: '“Choosing or changing your family doctor (GP)”: what is the most common mistake to avoid?',
                    a: 'Trying to select a doctor who has already reached their maximum patient list quota (massimale).',
                },
            ],
            sources: [
                {
                    title: 'Choosing and changing your doctor (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'General legal rights on GP selection.',
                },
                {
                    title: 'Guide to local healthcare services (in Italian)',
                    organization: 'Regione Lombardia / Italian Regions',
                    usedFor: 'Example of a regional online GP-selection portal.',
                },
            ],
            newcomersNote:
                'Foreign residents registered with the SSN (mandatory or voluntary enrolment) have the same GP choice rights as Italian citizens. If you already hold municipal Anagrafe residence, wait until your ASL database reflects it; in some regions participating pharmacies can perform GP selection for you for free if you do not yet have SPID.',
        },
        'fascicolo-sanitario-elettronico': {
            id: 'fascicolo-sanitario-elettronico',
            title: 'Electronic Health Record (FSE)',
            seoTitle: 'Electronic Health Record in Italy (FSE): how to log in and use it',
            seoDescription:
                'Access medical test results, hospital discharge notes and NRE electronic prescriptions in Italy via your regional Fascicolo Sanitario Elettronico (FSE) with SPID or CIE.',
            audience: ['residents & citizens'],
            mainEntity: 'Region / Ministry of Health',
            summary:
                'Access your clinical history, lab reports and prescriptions directly from your smartphone.',
            synthesis:
                'Italy’s Fascicolo Sanitario Elettronico (FSE — Electronic Health Record) securely gathers clinical records produced across public SSN facilities. It lets you download diagnostic reports, view electronic prescriptions, check A&E discharge summaries and inspect vaccination certificates.',
            prerequisites: [
                'Digital identity credentials (SPID or CIE)',
                'Codice Fiscale (tax identification code)',
            ],
            whenToDo:
                'To view laboratory test results, retrieve an electronic prescription for the chemist or review your medical records.',
            doNow: [
                'Download your Region’s official health app or open the regional FSE portal.',
                'Sign in securely using SPID or CIE.',
                'Grant consultation consent (essential so emergency doctors can consult your file).',
                'Open the “Referti” (Reports) and “Ricette” (Prescriptions) sections.',
                'Show the prescription’s NRE code directly at the pharmacy without printing paper.',
            ],
            steps: [
                'Download your Region’s official health app or open the regional FSE portal.',
                'Sign in securely using SPID or CIE.',
                'Grant consultation consent (essential so emergency doctors can consult your file).',
                'Open the “Referti” (Reports) and “Ricette” (Prescriptions) sections.',
                'Show the prescription’s NRE code directly at the pharmacy without printing paper.',
            ],
            dontDo: [
                'Do not share your SPID or CIE login credentials with anyone.',
                'Do not forget to upload reports from private clinics manually where your portal allows it.',
                'Do not worry excessively about privacy: every access is logged and encrypted.',
            ],
            commonErrors: [
                'Expecting your FSE to contain records from 20 years ago automatically (records normally appear from activation onwards or shortly before).',
                'Failing to grant consultation consent: without consent, your file exists but appears empty to treating clinicians.',
                'Searching inside the FSE for private-clinic test results (many private facilities do not transmit them automatically).',
            ],
            askHelpWhen: [
                'If public hospital test reports are missing from your record.',
                'If you want to authorise a spouse or adult child to manage your record via official proxy.',
            ],
            whoCanHelp: [
                'Your regional health portal’s technical helpdesk',
                'Local ASL administrative offices',
                'Pharmacies (support for activating FSE consent settings)',
            ],
            whereToDo: 'Smartphone app or desktop browser.',
            timeToComplete: '5 minutes to sign in.',
            practicalDisclaimer:
                'The FSE is active across Italy for SSN enrollees, though upload coverage depends on individual regional health facilities.',
            checklist: [
                'Signed in via SPID or CIE',
                'Consultation consent granted',
                'Record population consent checked',
                'Latest test reports visible',
                'Prescription notifications enabled',
            ],
            faqs: [
                {
                    q: '“Electronic Health Record (FSE)”: when is this needed?',
                    a: 'To view test results, download an e-prescription for the pharmacy or check past care records.',
                },
                {
                    q: '“Electronic Health Record (FSE)”: where do you use it?',
                    a: 'Smartphone app or desktop browser.',
                },
                {
                    q: '“Electronic Health Record (FSE)”: how long does it take?',
                    a: 'Indicative timing: 5 minutes to log in.',
                },
                {
                    q: '“Electronic Health Record (FSE)”: what is the most common mistake to avoid?',
                    a: 'Expecting your FSE to automatically include records going back 20 years (they typically run from activation onwards or shortly before).',
                },
            ],
            sources: [
                {
                    title: 'Fascicolo Sanitario Elettronico (in Italian)',
                    organization: 'Department for Digital Transformation',
                    usedFor: 'National FSE infrastructure and overview.',
                },
                {
                    title: 'Privacy and the Electronic Health Record (in Italian)',
                    organization: 'Garante Privacy (Italian Data Protection Authority)',
                    usedFor: 'Sensitive health-data protection rules.',
                },
            ],
        },
        'ricetta-elettronica': {
            id: 'ricetta-elettronica',
            title: 'Electronic prescriptions (Ricetta elettronica)',
            seoTitle: 'Electronic prescriptions in Italy: NRE code and pharmacies',
            seoDescription:
                'How digital medical prescriptions work in Italy: receiving your NRE code via SMS, email or FSE and collecting medication with your Tessera Sanitaria.',
            audience: ['residents & citizens'],
            mainEntity: 'Ministry of Health',
            summary:
                'How to receive and collect digital NHS prescriptions at Italian pharmacies without needing a paper slip.',
            synthesis:
                'A paperless Italian prescription links the medical order to your Codice Fiscale via a unique NRE (Numero di Ricetta Elettronica) code.',
            steps: [
                'Your doctor issues the electronic prescription and sends your NRE code (by SMS, email or regional app)',
                'Go to any pharmacy carrying your Tessera Sanitaria',
                'Show the NRE barcode/code or ask the pharmacist to retrieve it using your Tessera Sanitaria',
                'Collect your medicine and pay any regional ticket co-payment if due',
            ],
            commonErrors: [
                'Misplacing the NRE code if a pharmacy system cannot pull it from your Tessera Sanitaria alone.',
                'Trying to fill an expired prescription: every NHS e-prescription carries a statutory validity limit.',
                'Sharing screenshots of medical prescriptions containing sensitive health details on messaging apps or social media.',
            ],
            checklist: [
                'NRE prescription code received',
                'Tessera Sanitaria to hand',
                'Pharmacy visited',
            ],
            faqs: [
                {
                    q: '“Electronic prescriptions (Ricetta elettronica)”: what is the most common mistake to avoid?',
                    a: 'Losing the NRE code if the chemist cannot look up the prescription via your Tessera Sanitaria.',
                },
                {
                    q: '“Electronic prescriptions (Ricetta elettronica)”: what is the first step?',
                    a: 'Your doctor issues the prescription and sends you the NRE code (via SMS, email or app).',
                },
            ],
            sources: [
                {
                    title: 'The electronic prescription (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Digital prescription legislation',
                },
            ],
        },
        'esenzioni-ticket': {
            id: 'esenzioni-ticket',
            title: 'Healthcare fee exemptions (Esenzioni ticket)',
            seoTitle: 'Healthcare ticket exemptions in Italy: E01–E04 & chronic conditions',
            seoDescription:
                'Who qualifies for Italian SSN healthcare co-payment exemptions by income (codes E01, E02, E03, E04), chronic condition or disability, and how to ensure it appears on prescriptions.',
            audience: ['residents & citizens', 'older adults', 'persons with disabilities'],
            mainEntity: 'Ministry of Health / ASL',
            summary:
                'Who qualifies to pay zero or reduced NHS “ticket” co-payments on specialist visits and diagnostics by income, age or medical condition.',
            synthesis:
                'Statutory SSN healthcare reliefs waiving diagnostic and specialist visit co-payments where eligibility criteria are met.',
            steps: [
                'Check whether you qualify under an income-based code (E01, E02, E03, E04)',
                'Check whether you qualify due to a recognised chronic or rare condition',
                'Visit your local ASL desk or regional portal if self-certification is required',
                'Make sure your doctor records the exemption code on every prescription',
            ],
            commonErrors: [
                'Self-certifying an income exemption without meeting the legal threshold: Agenzia delle Entrate and ASL run cross-checks and impose fines.',
                'Forgetting to renew an expiring exemption or notify a change in household income.',
                'Forgetting to ask your doctor to include the exemption code on the prescription before issuing it.',
            ],
            checklist: [
                'Eligibility rules verified',
                'Exemption code confirmed',
                'Exemption certificate saved safely',
            ],
            faqs: [
                {
                    q: '“Healthcare fee exemptions (Esenzioni ticket)”: what is the most common mistake to avoid?',
                    a: 'Self-certifying an income-based exemption when you do not meet the income criteria: strict audits and penalties apply.',
                },
                {
                    q: '“Healthcare fee exemptions (Esenzioni ticket)”: what is the first step?',
                    a: 'Check whether you fall within the income-based categories (E01, E02, E03, E04).',
                },
            ],
            sources: [
                {
                    title: 'Ticket co-payment exemptions (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Official exemption categories',
                },
            ],
            newcomersNote:
                'Income codes E01–E04 rely on gross household taxable income (not ISEE) and specific age or unemployment conditions (for example E01 covers under-6s or over-65s under threshold; E02 covers registered unemployed workers). Never tick an E01–E04 exemption without verifying prior-year Italian tax figures at an ASL counter or CAF.',
        },
        'prenotare-visite-cup': {
            id: 'prenotare-visite-cup',
            title: 'Booking SSN visits via CUP',
            seoTitle: 'Booking public healthcare appointments in Italy through CUP',
            seoDescription:
                'How to book SSN specialist visits and diagnostic tests via regional CUP: doctor’s referral (impegnativa), U/B/D/P priority codes, NRE and cancellation fines.',
            audience: ['residents & citizens'],
            mainEntity: 'Region / ASL',
            summary:
                'How to use Italy’s CUP (Centro Unico di Prenotazione) centralised booking system for public NHS scans and specialist consultations.',
            synthesis:
                'CUP is the regional centralised portal and call system used to book public NHS diagnostic exams and specialist appointments.',
            steps: [
                'Obtain an official referral (impegnativa) from your family doctor',
                'Call your Region’s toll-free CUP line or log in to its online booking portal',
                'Provide the prescription number (NRE) and your Codice Fiscale',
                'Pick from available dates and clinics (you may ask for the earliest slot anywhere in the province)',
                'Save your booking confirmation code and ticket payment instructions',
            ],
            commonErrors: [
                'Failing to cancel an unwanted appointment in advance: many Italian regions impose an administrative fine for no-shows.',
                'Booking without checking the urgency priority code written on the referral (U, B, D, P).',
                'Accepting an appointment beyond maximum waiting times without asking CUP for regional patient-protection alternatives (percorsi di tutela).',
            ],
            checklist: [
                'Doctor’s referral obtained',
                'Appointment confirmed via CUP',
                'Clinic address and date recorded',
            ],
            faqs: [
                {
                    q: '“Booking SSN visits via CUP”: what is the most common mistake to avoid?',
                    a: 'Failing to cancel an appointment you cannot attend: in many Italian regions a missed-visit penalty fee applies.',
                },
                {
                    q: '“Booking SSN visits via CUP”: what is the first step?',
                    a: 'Obtain the official referral (impegnativa) from your family doctor.',
                },
            ],
            sources: [
                {
                    title: 'CUP appointment booking system (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Waiting-list and booking rules',
                },
            ],
            newcomersNote:
                'Priority letters on an Italian referral mean: U (Urgente — within 72 hours), B (Breve — within 10 days), D (Differibile — 30 days for visits / 60 days for diagnostics) and P (Programmata — up to 120 days). If public slots miss those guarantees, ask your ASL about regional overflow or intra-moenia protection options.',
        },
        'guardia-medica': {
            id: 'guardia-medica',
            title: 'Guardia Medica (out-of-hours medical service)',
            seoTitle: 'Guardia Medica in Italy: night and weekend out-of-hours doctors',
            seoDescription:
                'When and how to call Italy’s Guardia Medica (Continuità Assistenziale) from 20:00 to 8:00 on weekdays and 24 hours at weekends and public holidays (or 116117).',
            audience: ['residents & citizens'],
            mainEntity: 'ASL',
            summary:
                'Who to contact at night, at weekends or on public holidays when your GP is off duty and it is not a life-threatening emergency.',
            synthesis:
                'Out-of-hours public medical service handling non-emergency illness outside regular GP surgery hours.',
            whenToDo:
                'From 20:00 to 8:00 on weekdays and 24 hours out of 24 on pre-holidays and public holidays.',
            steps: [
                'Call your local area’s Guardia Medica number (or 116117 where activated)',
                'Describe your symptoms clearly to the duty doctor on the telephone',
                'Wait for telephone advice, an invitation to attend the clinic or a home visit where clinically required',
                'Remember that Guardia Medica doctors only issue prescriptions for urgent short-term treatments',
            ],
            commonErrors: [
                'Calling Guardia Medica during an acute medical emergency: if someone’s life is at risk, always dial 112.',
                'Attending Hospital A&E (Pronto Soccorso) for mild ailments that Guardia Medica can handle quickly.',
                'Forgetting to have your regular medication list, allergies and Tessera Sanitaria nearby before phoning.',
            ],
            checklist: [
                'Local telephone number saved',
                'Symptoms summarised clearly',
                'Tessera Sanitaria to hand',
            ],
            faqs: [
                {
                    q: '“Guardia Medica (out-of-hours medical service)”: when does it operate?',
                    a: 'From 20:00 to 8:00 on weekdays and 24 hours out of 24 on pre-holidays and public holidays.',
                },
                {
                    q: '“Guardia Medica (out-of-hours medical service)”: what is the most common mistake to avoid?',
                    a: 'Calling Guardia Medica for an emergency: in any life-threatening situation, dial 112 immediately.',
                },
                {
                    q: '“Guardia Medica (out-of-hours medical service)”: what is the first step?',
                    a: 'Call your local Guardia Medica number (or dial 116117 in regions where it is live).',
                },
            ],
            sources: [
                {
                    title: 'Continuità assistenziale — out-of-hours service (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Statutory service definition and remit',
                },
            ],
        },
        'consultorio-servizi': {
            id: 'consultorio-servizi',
            title: 'Consultorio Familiare: free public clinics & services',
            seoTitle: 'Consultorio Familiare in Italy: women’s health, family & youth support',
            seoDescription:
                'What Italy’s public Consultorio Familiare offers without a GP referral: gynaecology, pregnancy, contraception, psychological support and free confidential access.',
            audience: ['families', 'minors'],
            mainEntity: 'ASL',
            summary:
                'Free or low-cost public clinical, reproductive, couple and adolescent support across Italian health districts.',
            synthesis:
                'Consultori Familiari are local public health centres offering open, generally free access to gynaecological, psychological, social and legal support in a confidential setting.',
            prerequisites: [
                'No GP referral (impegnativa) required for most core services',
            ],
            whenToDo:
                'For contraception, pregnancy care, preventive screenings, relationship strain or youth psychological counselling.',
            doNow: [
                'Find your nearest public Consultorio on your local ASL website.',
                'Check opening hours and booking rules (some clinics offer walk-in hours, others require an appointment).',
                'Phone or visit in person to ask for a consultation or clinical visit.',
                'Speak openly about what you need: the team combines medical, psychological and social specialists.',
                'Remember that minors can access services autonomously without parents for contraception and sexual health.',
            ],
            steps: [
                'Find your nearest public Consultorio on your local ASL website.',
                'Check opening hours and booking rules (some clinics offer walk-in hours, others require an appointment).',
                'Phone or visit in person to ask for a consultation or clinical visit.',
                'Speak openly about what you need: the team combines medical, psychological and social specialists.',
                'Remember that minors can access services autonomously without parents for contraception and sexual health.',
            ],
            dontDo: [
                'Do not assume it is exclusively for women: Consultori welcome everyone, including men, parents and couples.',
                'Do not stay away due to cost fears: the vast majority of Consultorio consultations are completely free.',
                'Do not hesitate to ask for confidential support if you are experiencing domestic abuse.',
            ],
            commonErrors: [
                'Mistaking the Consultorio for an ordinary gynaecology room (it integrates medical, social and psychological care).',
                'Assuming a family doctor’s referral is always needed before contacting them.',
                'Assuming waiting times match hospital outpatient departments (access is frequently much quicker).',
            ],
            askHelpWhen: [
                'For unplanned-pregnancy care and statutory termination support (IVG).',
                'If you have questions regarding contraception or sexual health.',
                'During severe family conflict or parenting crises.',
            ],
            whoCanHelp: [
                'Consultorio midwives and gynaecologists',
                'Psychologists and social workers',
                'Professional educators',
            ],
            whereToDo: 'Local Consultorio Familiare clinics (usually outside main hospital buildings).',
            timeToComplete: '30-60 minutes for an initial intake session.',
            practicalDisclaimer:
                'Statutory confidentiality and anonymity guarantees apply in defined situations (such as minors and IVG).',
            checklist: [
                'Nearest Consultorio located',
                'Opening hours checked',
                'Specific service needed identified',
                'Appointment booked where required',
                'Identity documents packed',
            ],
            faqs: [
                {
                    q: '“Consultorio Familiare: free public clinics & services”: when is this needed?',
                    a: 'For contraception, pregnancy care, screening, family difficulties or adolescent psychological support.',
                },
                {
                    q: '“Consultorio Familiare: free public clinics & services”: where do you go?',
                    a: 'Local Consultorio Familiare clinics (typically separate from main hospitals).',
                },
                {
                    q: '“Consultorio Familiare: free public clinics & services”: how long does it take?',
                    a: 'Indicative timing: 30-60 minutes for a first consultation.',
                },
                {
                    q: '“Consultorio Familiare: free public clinics & services”: what is the most common mistake to avoid?',
                    a: 'Viewing a Consultorio purely as a basic gynaecology clinic when it also delivers social and psychological care.',
                },
            ],
            sources: [
                {
                    title: 'Consultori Familiari overview (in Italian)',
                    organization: 'Istituto Superiore di Sanità (ISS)',
                    usedFor: 'Mapping and statutory functions of Consultori.',
                },
                {
                    title: 'Women’s health (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Screening and preventive care programmes.',
                },
            ],
            newcomersNote:
                'If you are experiencing domestic abuse, you can also call 1522 (free 24/7, multilingual including English) alongside your local Consultorio, or 112 in immediate danger.',
        },
        'cps-csm-orientamento': {
            id: 'cps-csm-orientamento',
            title: 'Public mental health centres (CPS / CSM): overview',
            seoTitle: 'Mental health centres (CPS / CSM) in Italy: how to access care',
            seoDescription:
                'How public SSN Centro Psico-Sociale (CPS) and Centro Salute Mentale (CSM) services work in Italy: GP referral, first appointment, confidentiality and multidisciplinary care.',
            audience: ['adults', 'families'],
            mainEntity: 'ASL',
            summary:
                'Understanding Italy’s local public mental-health centres (CPS in Lombardy / CSM elsewhere) and how to request care.',
            synthesis:
                'A CPS (Centro Psico-Sociale) or CSM (Centro di Salute Mentale) is the public community clinic responsible for diagnosis, treatment and recovery in mental health, working within your district to protect wellbeing openly and respectfully.',
            prerequisites: [
                'Family doctor’s referral (impegnativa — usually required for an initial consultation)',
            ],
            whenToDo:
                'Whenever psychological distress affects daily life, including anxiety, depression or more complex mental-health conditions.',
            doNow: [
                'Speak with your family doctor (GP): they can assess your needs and write the referral.',
                'Contact the CPS or CSM serving your municipality/district to arrange an intake meeting.',
                'At the first assessment session, explain what you are going through to a trained clinician.',
                'Agree a personalised care plan combining talking therapies, psychiatric support and social assistance where helpful.',
                'Know that public centres uphold strict medical confidentiality and respect personal dignity.',
            ],
            steps: [
                'Speak with your family doctor (GP): they can assess your needs and write the referral.',
                'Contact the CPS or CSM serving your municipality/district to arrange an intake meeting.',
                'At the first assessment session, explain what you are going through to a trained clinician.',
                'Agree a personalised care plan combining talking therapies, psychiatric support and social assistance where helpful.',
                'Know that public centres uphold strict medical confidentiality and respect personal dignity.',
            ],
            dontDo: [
                'Do not feel ashamed to seek help: mental health matters just as much as physical health.',
                'Do not worry about stigma: thousands of people use outpatient CPS/CSM clinics for anxiety, depression or temporary crises.',
                'Do not stop prescribed therapy or sessions abruptly without discussing it with your care team.',
            ],
            commonErrors: [
                'Thinking CPS/CSM is a closed inpatient facility (it is an open outpatient community clinic).',
                'Assuming treatment relies only on medication (care is multidisciplinary and includes psychotherapy).',
                'Waiting until a situation turns into a crisis before contacting local services.',
            ],
            askHelpWhen: [
                'In the event of frequent panic attacks, deep sadness or intrusive thoughts.',
                'If a relative shows signs of acute psychological distress.',
                'In a psychiatric emergency (attend Hospital Pronto Soccorso directly).',
            ],
            whoCanHelp: [
                'SSN psychiatrists and psychologists',
                'Specialist psychiatric nurses',
                'Educators and clinical social workers',
            ],
            whereToDo: 'Your local ASL’s District CPS / CSM outpatient centre.',
            timeToComplete: '45-60 minutes for an initial intake meeting.',
            practicalDisclaimer:
                'Strict medical confidentiality applies under Italian law; clinical records are strictly private and never accessible to employers or external parties.',
            checklist: [
                'GP referral obtained',
                'District CPS/CSM address located',
                'Intake session booked',
                'Tessera Sanitaria ready',
                'Previous medical history gathered',
            ],
            faqs: [
                {
                    q: '“Public mental health centres (CPS / CSM): overview”: when is this needed?',
                    a: 'When psychological distress affects daily life or for anxiety, depressive or more complex conditions.',
                },
                {
                    q: '“Public mental health centres (CPS / CSM): overview”: where do you go?',
                    a: 'At your local ASL’s District CPS / CSM outpatient centre.',
                },
                {
                    q: '“Public mental health centres (CPS / CSM): overview”: how long does it take?',
                    a: 'Indicative timing: 45-60 minutes for an initial intake session.',
                },
                {
                    q: '“Public mental health centres (CPS / CSM): overview”: what is the most common mistake to avoid?',
                    a: 'Assuming CPS/CSM is a closed ward (it is an open outpatient community clinic).',
                },
            ],
            sources: [
                {
                    title: 'Mental health services in Italy (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Official overview of local psychiatric and psychological services.',
                },
                {
                    title: 'Mental health: citizen guide to public services (in Italian)',
                    organization: 'AIRSAM',
                    usedFor: 'Patient rights and practical orientation.',
                },
            ],
        },
        'numero-116117': {
            id: 'numero-116117',
            title: '116117 helpline: where it operates & when to call',
            seoTitle: 'Italy’s 116117 medical number: non-urgent care & regional roll-out',
            seoDescription:
                'How the harmonised European 116117 medical number works in activated Italian regions (such as Lombardy and Piedmont) for out-of-hours Guardia Medica.',
            audience: ['residents & citizens'],
            mainEntity: 'Region',
            summary:
                'The harmonised European telephone number for non-emergency out-of-hours medical care and health advice.',
            synthesis:
                'Single telephone gateway to out-of-hours medical continuity (Guardia Medica) and non-urgent care in regions where active.',
            steps: [
                'Check whether this number is live in your Region (such as Lombardy or Piedmont)',
                'Dial 116117 from any landline or mobile phone',
                'Speak with the operator to reach non-urgent out-of-hours medical guidance',
                'Use this helpline to connect to Guardia Medica or local non-emergency health services',
            ],
            commonErrors: [
                'Calling 116117 in a medical emergency: emergencies always require calling 112.',
                'Assuming this helpline is operational in every Italian region without checking first.',
                'Not saving your local Guardia Medica direct phone number in regions where 116117 is not yet live.',
            ],
            checklist: [
                'Number dialled correctly',
                'Regional activation verified',
                'Non-urgent care guidance received',
            ],
            faqs: [
                {
                    q: '“116117 helpline: where it operates & when to call”: what is the most common mistake to avoid?',
                    a: 'Using 116117 for acute emergencies: always call 112 instead.',
                },
                {
                    q: '“116117 helpline: where it operates & when to call”: what is the first step?',
                    a: 'Check whether it is active in your Region (for instance Lombardy or Piedmont).',
                },
            ],
            sources: [
                {
                    title: 'Harmonised European Number 116117 (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'National framework for non-urgent medical access',
                },
            ],
        },
        'tessera-sanitaria-smarrita': {
            id: 'tessera-sanitaria-smarrita',
            title: 'Lost or stolen Tessera Sanitaria (health card): get a new one',
            seoTitle: 'Lost Italian health card: free replacement',
            seoDescription: 'Replace a lost or stolen Tessera Sanitaria for free: online with SPID, CIE or CNS in the Agenzia delle Entrate area, or by PEC, in person or at the ASL.',
            audience: ['residents & citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary: 'The replacement is free: request it online in the Agenzia delle Entrate reserved area with SPID, CIE or CNS, or by PEC, at an office or your ASL.',
            question: 'I lost my health card: how do I get a new one?',
            synthesis: 'After theft, loss, damage or non-delivery you can request a new card. It arrives by post in about 3 to 4 weeks; meanwhile you can print a copy or the certificate.',
            whenToDo: 'Right after theft or loss, or if the card is damaged or never reached you.',
            whereToDo: 'Online (Agenzia delle Entrate reserved area), by PEC, at an Agency office by appointment or at your ASL.',
            estimatedCosts: 'Free',
            timeToComplete: 'About 3 to 4 weeks for delivery by post',
            prerequisites: [
                'Already having a Codice Fiscale and registration with the National Health Service',
            ],
            whatToPrepare: [
                'SPID, CIE or CNS for the online request',
                'Without a digital identity: completed form AA4/8 and a copy of an ID document',
                'The police report of theft or loss, if you filed one',
            ],
            steps: [
                'After theft or loss the Agency advises filing a report with the authorities',
                'Sign in to the Agenzia delle Entrate reserved area with SPID, CIE or CNS and open the service “Riemissione della Tessera Sanitaria” (health card reissue)',
                'Check the delivery address and send the request (an address other than your residence is allowed only in particular cases)',
                'While waiting, print a preview of the new card or download the paper certificate (reserved area, Sistema TS or ASL)',
                'Without SPID, CIE or CNS: send form AA4/8 and a copy of your ID by PEC to an Agency office (no copy needed if you sign digitally)',
                'Alternatively, go to an Agenzia delle Entrate office by appointment, or to your ASL',
            ],
            officialLinksV2: [
                {
                    label: 'Health card: replacement (Agenzia delle Entrate, in Italian)',
                    ente: 'Agenzia delle Entrate',
                    useWhen: 'To read the rules and reach the online request',
                    beforeOpening: ['SPID, CIE or CNS'],
                },
                {
                    label: 'Sistema Tessera Sanitaria: new card and certificate (in Italian)',
                    ente: 'Sistema Tessera Sanitaria',
                    useWhen: 'To download a copy of the card; a replacement with microchip is requested from the Agenzia delle Entrate',
                    beforeOpening: ['SPID, CIE or an activated TS-CNS'],
                },
                {
                    label: 'Codice Fiscale card duplicate without login (in Italian)',
                    ente: 'Agenzia delle Entrate',
                    useWhen: 'Only if you hold the Codice Fiscale card and not the health card',
                    beforeOpening: [
                        'Codice Fiscale or personal details',
                        'Details of the previous year’s tax return',
                    ],
                },
            ],
            commonErrors: [
                'Mixing up the health card with the green Codice Fiscale card, which gives no right to health care',
                'Carrying on using the old TS-CNS as an online identity: the duplicate request deactivates it',
                'Paying private websites for the duplicate: the health card is free',
                'Waiting for the new card before buying medicines: for the National Health Service the Codice Fiscale on the prescription is what counts',
            ],
            ifYouHaveProblems: [
                'You must travel abroad without the card: ask your ASL for the replacement certificate of the European card (TEAM)',
                'The new card does not arrive: check your address in the tax register; you can also request a reissue for non-delivery',
                'The card shows wrong details: residents should contact the Comune; if the error is only on the card, the Agenzia delle Entrate',
            ],
            whoCanHelp: [
                'Agenzia delle Entrate: 800.90.96.96',
                'Sistema Tessera Sanitaria: toll-free number 800 030 070, Monday to Saturday 8-20',
                'Your ASL (local health authority)',
            ],
            checklist: [
                'I filed a report, if it was theft or loss',
                'I sent the duplicate request',
                'I checked the delivery address',
                'I printed the copy or certificate, if I need it now',
            ],
            faqs: [
                {
                    q: 'How much does a replacement health card cost?',
                    a: 'Nothing: the Tessera Sanitaria is free.',
                },
                {
                    q: 'How long does the new health card take to arrive?',
                    a: 'It is sent only by post and takes about 3 to 4 weeks, to the address recorded in the tax register.',
                },
                {
                    q: 'Can I get a copy straight away?',
                    a: 'Yes: in the Agenzia delle Entrate reserved area you can print a preview of the requested card or the last valid card. The paper certificate can also be downloaded from Sistema TS or requested at the ASL.',
                },
                {
                    q: 'What if I have no SPID, CIE or CNS?',
                    a: 'Send form AA4/8 with a copy of your ID by PEC (no copy needed if you sign digitally) to an Agenzia delle Entrate office, or go to an office by appointment or to your ASL.',
                },
                {
                    q: 'Can I request a duplicate for my child?',
                    a: 'Yes, in the same ways. To do it online you must first request authorisation to act on behalf of the child.',
                },
                {
                    q: 'How often can I request a duplicate online?',
                    a: 'The Sistema Tessera Sanitaria portal states one online request per person per calendar year.',
                },
            ],
            sources: [
                {
                    title: 'The health card (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Free of charge, duplicate, police report, minors, European card, wrong details',
                },
                {
                    title: '“Tessera sanitaria” guide, May 2025 (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Reissue service, PEC with form AA4/8, deactivation of the TS-CNS',
                },
                {
                    title: 'Codice Fiscale and health card: frequently asked questions (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Delivery by post in about 3 to 4 weeks, green card',
                },
                {
                    title: 'Request a duplicate health card (in Italian)',
                    organization: 'Sistema Tessera Sanitaria',
                    usedFor: 'Online request once per calendar year, TS and TS-CNS, toll-free number',
                },
                {
                    title: 'Duplicate Codice Fiscale card request (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Service without login, not available to health card holders',
                },
            ],
        },
        'invalidita-civile-orientamento': {
            id: 'invalidita-civile-orientamento',
            title: 'Civil disability: health assessment overview',
            audience: ['Citizens', 'People with disabilities', 'Older adults'],
            mainEntity: 'INPS',
            summary: 'First steps towards recognition of civil disability (invalidità civile) and the related health benefits.',
            synthesis: 'The route to recognition as a person with a civil disability, blindness or deafness.',
            steps: [
                'Go to your GP for the electronic “certificato medico introduttivo” (introductory medical certificate)',
                'Ask for the receipt showing the certificate number',
                'If the certificate follows the old rules and you live in a province outside the pilot scheme, submit the INPS application by 31 December 2026, including through a patronato (welfare advice centre)',
                'From 1 January 2027 the new certificate sent online by the doctor is normally enough, with no separate application. If you are 70 or over, ask your doctor whether you also need the application',
                'Wait for the assessment appointment',
                'Receive the final report at home or by PEC (certified email)',
            ],
            commonErrors: [
                'Outside the pilot provinces: not linking a certificate issued under the old rules to the INPS application by 31 December 2026. After that date it can no longer be used.',
                'Not bringing up-to-date medical documentation to the assessment.',
                'Not appealing within the deadline if you disagree with the report.',
            ],
            checklist: [
                'Medical certificate done',
                'INPS application sent by 31 December 2026, if required',
                'Assessment completed',
                'Report received',
            ],
            faqs: [
                {
                    q: '“Civil disability: health assessment overview”: what is the most common mistake to avoid?',
                    a: 'Outside the pilot provinces: not linking a certificate issued under the old rules to the INPS application by 31 December 2026. After that date it can no longer be used.',
                },
                {
                    q: '“Civil disability: health assessment overview”: what is the first step?',
                    a: 'Go to your GP for the electronic “certificato medico introduttivo” (introductory medical certificate).',
                },
            ],
            sources: [
                {
                    title: 'INPS Message No. 4115 of 9 December 2026 — Disability reform (in Italian)',
                    organization: 'INPS',
                    usedFor: '31 December 2026 deadline and new procedure from 2027',
                },
            ],
        },
        'scelta-pediatra-ssn': {
            id: 'scelta-pediatra-ssn',
            title: 'Choosing or changing an SSN paediatrician',
            seoTitle: 'How to choose or switch an SSN paediatrician in Italy',
            seoDescription:
                'Registering a child with an SSN Pediatra di Libera Scelta (usually up to age 14) through regional health portals or ASL, and aligning ANPR residence.',
            audience: ['families'],
            mainEntity: 'Region / ASL',
            summary:
                'Paediatrician registration (pediatra di libera scelta) is handled by your regional health portal or ASL using the same channels as choosing an adult GP. Ensure your child’s Tessera Sanitaria and health registration address are aligned.',
            steps: [
                'Check that your child is formally enrolled in Italy’s SSN (valid Tessera Sanitaria).',
                'Use your Region’s or ASL’s online GP/paediatrician portal (Scelta e Revoca) or attend an ASL desk.',
                'If you move to a different municipality, update healthcare registration: ANPR residence and ASL records must match.',
                'A child’s FSE Electronic Health Record follows regional activation rules and parental consent.',
            ],
            commonErrors: [
                'Attending Hospital A&E (Pronto Soccorso) solely to ask for paediatrician registration',
            ],
            dontDo: [
                'Do not leave a child without an assigned doctor after changing home',
            ],
            checklist: [
                'Child’s Tessera Sanitaria to hand',
                'Selection/change completed through your regional channel',
                'Check that your child is formally enrolled in Italy’s SSN (valid Tessera Sanitaria).',
                'Use your Region’s or ASL’s online GP/paediatrician portal (Scelta e Revoca) or attend an ASL desk.',
                'If you move to a different municipality, update healthcare registration: ANPR residence and ASL records must match.',
            ],
            faqs: [
                {
                    q: 'Up to what age does a child stay with an SSN paediatrician?',
                    a: 'As a standard rule up to 14 years of age, with possible extensions provided by local ASLs. Confirm on your Region’s website.',
                },
                {
                    q: 'Do you need an ISEE certificate to choose a paediatrician?',
                    a: 'No ISEE is needed to register. ISEE is only relevant separately for income-linked ticket exemptions or other means-tested reliefs.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'To access your Electronic Health Record and links to regional SSN selection portals.',
                    beforeOpening: ['SPID or CIE'],
                },
                {
                    useWhen: 'To keep your Anagrafe registered residence aligned with ASL records after moving.',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Fascicolo Sanitario Elettronico (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Digital health portal access',
                },
            ],
        },
        'vaccinazione-autunno-fse': {
            id: 'vaccinazione-autunno-fse',
            title: 'Autumn 2026 vaccination: booking flu & Covid jabs',
            seoTitle: 'Seasonal flu & Covid vaccinations in Italy via FSE & pharmacies',
            seoDescription:
                'How to book joint seasonal flu and Covid vaccinations in Italy via your FSE 2.0 portal, participating community pharmacies or GP: free groups (over 60, children, pregnant women) and timing.',
            audience: ['residents & citizens', 'older adults', 'caregivers', 'families'],
            mainEntity: 'Ministry of Health',
            summary:
                'How to book co-administered flu and Covid booster vaccinations through Italy’s FSE 2.0 Electronic Health Record, community pharmacies and registered family doctors.',
            synthesis:
                'The 2026-2027 vaccination campaign («Il vaccino, la risposta che ti protegge») provides free flu jabs and Covid boosters for people over 60, children aged 6 months to 6 years, pregnant women, clinically vulnerable patients and caregivers through GPs, paediatricians, FSE and pharmacies.',
            whenToDo: 'Between October and December to secure peak immune protection through the winter season.',
            scenario:
                'You wish to protect yourself or vulnerable relatives against seasonal influenza and get a free Covid booster.',
            steps: [
                'Log in to your regional Electronic Health Record portal (FSE 2.0) using SPID, CIE or TS-CNS',
                'Open the dedicated «Campagna vaccinale autunno 2026» (Autumn Vaccination Campaign) area',
                'Pick your preferred clinic between your GP’s surgery, ASL vaccination hub or a participating pharmacy, and say whether you want the flu jab only or the Covid booster too in the same appointment',
                'Choose an available date and time slot and save your barcode appointment pass',
                'Attend the appointment with your Tessera Sanitaria and any medication or condition notes',
                'Check within 24-48 hours that the vaccination appears inside your FSE digital vaccination booklet',
            ],
            doNow: [
                'Check whether you qualify for free vaccination (such as adults over 60, chronic conditions or caregivers)',
                'Open your regional FSE portal or telephone your local pharmacy for available slots',
            ],
            dontDo: [
                'Do not wait for the December/January flu peak: developing full protection takes around two weeks after vaccination',
                'Do not avoid co-administration unnecessarily: Ministry of Health guidance confirms safe dual administration during a single appointment',
            ],
            whatToPrepare: [
                'Valid Tessera Sanitaria (TS-CNS)',
                'List of daily medications for the pre-vaccination screening check',
                'Chronic condition exemption slip if applicable (where under 60)',
            ],
            commonErrors: [
                'Forgetting to carry your Tessera Sanitaria to the appointment',
                'Assuming a GP’s prescription is required to book at a participating pharmacy (eligible priority groups have direct access)',
                'Turning up without a booking at the busiest ASL vaccination centres',
            ],
            askHelpWhen: [
                'If the person being vaccinated is housebound and needs home vaccination arranged through their GP or the ASL district',
                'If the FSE booking portal fails to recognise your eligible priority category',
            ],
            whoCanHelp: [
                'Your family doctor (GP / MMG) or SSN paediatrician (PLS)',
                'Participating SSN community pharmacies',
                'Local ASL CUP desk or URP office',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To read the official Ministry of Health vaccination circular and eligible groups.',
                    beforeOpening: [],
                },
                {
                    useWhen: 'To access the national Electronic Health Record portal.',
                    beforeOpening: ['SPID or CIE'],
                },
            ],
            checklist: [
                'Confirmed whether eligible for free NHS vaccination or standard booking',
                'Appointment booked via FSE or participating pharmacy',
                'Tessera Sanitaria carried to the clinic',
                'Vaccination confirmed inside Electronic Health Record',
            ],
            faqs: [
                {
                    q: '“Autumn 2026 vaccination: booking flu & Covid jabs”: when is this needed?',
                    a: 'Between October and December to secure strongest winter protection.',
                },
                {
                    q: '“Autumn 2026 vaccination: booking flu & Covid jabs”: what is the most common mistake to avoid?',
                    a: 'Forgetting your Tessera Sanitaria on the day of your appointment.',
                },
                {
                    q: '“Autumn 2026 vaccination: booking flu & Covid jabs”: who can I ask for help?',
                    a: 'Ask your family doctor (GP) or paediatrician, participating SSN pharmacies or your local ASL CUP/URP desk, especially if a home visit is needed for an immobile patient.',
                },
                {
                    q: '“Autumn 2026 vaccination: booking flu & Covid jabs”: what should I have ready?',
                    a: 'Valid Tessera Sanitaria; list of daily medicines for screening; condition exemption slip if under 60.',
                },
                {
                    q: 'Who can get the flu jab for free?',
                    a: 'People over 60, children aged 6 months to 6 years, women who are pregnant or have recently given birth, people of any age with chronic conditions, health and social care workers, staff of essential public services and caregivers looking after vulnerable people. If in doubt, ask your family doctor or paediatrician.',
                },
            ],
            sources: [
                {
                    title: 'Ministry of Health — Circular launching the 2026/2027 autumn-winter vaccination campaign (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Eligible categories, co-administration and booking channels',
                },
                {
                    title: 'Ministry of Health — 2026-2027 public influenza vaccination campaign (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Official priority groups and public guidance',
                },
            ],
        },
    },
}
