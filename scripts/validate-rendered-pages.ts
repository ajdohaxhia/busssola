import { ALL_MODULES } from '../src/data/modules/index';
import { LEARNING_PATHS } from '../src/data/paths';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';

async function validateRenderedPage(filePath: string, expectedText: string[]) {
    const html = fs.readFileSync(filePath, 'utf-8');
    const dom = new JSDOM(html);
    const document = dom.window.document;

    if (!document.querySelector('h1')) return `[${filePath}] Missing H1`;
    if (!document.querySelector('main')) return `[${filePath}] Missing main content`;

    const bodyText = document.body.textContent ?? '';
    for (const text of expectedText) {
        if (!html.includes(text) && !bodyText.includes(text)) {
            return `[${filePath}] Missing expected content: ${text}`;
        }
    }
    return null;
}

async function main() {
    console.log('🚀 Validating rendered static pages...');
    
    // Check key pages
    const checks = [
        { path: './out/moduli/index.html', expect: ['Catalogo', 'Tutte le guide pratiche', 'Fisco e Cittadini'] },
        { path: './out/tips/index.html', expect: ['Cose utili da sapere', 'Leggi tip'] },
        { path: './out/moduli/categoria/scuola/index.html', expect: ['Domande frequenti su Scuola', 'Piattaforma Unica'] },
        { path: './out/sos/index.html', expect: ['chiama 112', 'SOS'] },
        { path: './out/faq/index.html', expect: ['Busssola è davvero gratuita?'] },
        { path: './out/en/index.html', expect: ['From uncertainty to official procedure', 'Available in English right now'] },
        { path: './out/en/sos/index.html', expect: ['Call 112', 'SOS Centre'] },
        { path: './out/en/about/index.html', expect: ['Simplify, not replace'] },
        { path: './out/en/terms/index.html', expect: ['2. Limitation of Liability', 'Mandatory domain disclaimers'] },
        { path: './out/en/editorial-method/index.html', expect: ['Updates', 'Note on English translations'] },
        { path: './out/en/guides/index.html', expect: ['Practical Guides to Italy in English', 'Documents &amp; Identity'] },
        { path: './out/en/guides/identity-documents/index.html', expect: ['Documents &amp; Identity', 'Available only in Italian for now', 'SPID Application Kit'] },
        { path: './out/en/guides/identity-documents/recover-spid-credentials/index.html', expect: ['How to recover your SPID credentials', 'For newcomers to Italy', 'courtesy translation'] },
        { path: './out/en/guides/identity-documents/online-change-of-residence-anpr/index.html', expect: ['How to apply for a change of residence online', 'For newcomers to Italy', 'courtesy translation'] },
        { path: './out/en/guides/identity-documents/how-to-pay-pagopa-notice/index.html', expect: ['How to pay a pagoPA notice', 'For newcomers to Italy', 'courtesy translation'] },
        { path: './out/en/templates/spid/index.html', expect: ['SPID Application Kit', 'For newcomers to Italy', 'courtesy translation'] },
        { path: './out/en/guides/electronic-id-card-cie/index.html', expect: ['Electronic Identity Card (CIE)', 'How to request or renew a CIE'] },
        { path: './out/en/guides/change-of-residence/index.html', expect: ['Change of Residence', 'How to change your registered residence'] },
        { path: './out/en/guides/identity-documents-advanced/index.html', expect: ['Passports, Tax Code', 'Available only in Italian for now', 'Italian Passport Kit'] },
        { path: './out/en/guides/immigration-and-permits/index.html', expect: ['Immigration, Residence Permits', 'Available only in Italian for now', 'Residence Permit (Permesso di soggiorno) Kit'] },
        { path: './out/en/templates/index.html', expect: ['Document Preparation Kits', 'Residence Permit (Permesso di soggiorno) Kit', 'courtesy translation'] },
        { path: './out/en/templates/passport/index.html', expect: ['Italian Passport Kit', 'For newcomers to Italy'] },
        { path: './out/en/templates/residence-permit/index.html', expect: ['Residence Permit (Permesso di soggiorno) Kit', 'For newcomers to Italy'] },
        { path: './out/en/comparisons/index.html', expect: ['Clear Comparisons for Stress-Free Decisions', 'SPID vs CIE vs IT-Wallet', 'Scams &amp; Phishing'] },
        { path: './out/en/comparisons/spid-cie-it-wallet/index.html', expect: ['SPID vs CIE vs IT-Wallet', 'For newcomers to Italy', 'Three recommended steps'] },
        { path: './out/en/comparisons/how-to-spot-scams/index.html', expect: ['Online Scams: How to Spot Them Immediately', 'For newcomers to Italy', 'toll-free'] },
        { path: './out/en/help/index.html', expect: ['Help Centre', 'Local Storage', 'Go to Contact'] },
        { path: './out/en/transparency/index.html', expect: ['Transparency', 'Who funds the project?', 'courtesy translation'] },
        { path: './out/en/guides/housing-and-residence/index.html', expect: ['Housing, Rentals', 'Available only in Italian for now', 'Rental Contract Registration Kit'] },
        { path: './out/en/guides/housing-and-residence/how-to-check-a-tenancy-contract/index.html', expect: ['How to check a tenancy contract', 'For newcomers to Italy', 'courtesy translation'] },
        { path: './out/en/guides/healthcare-and-ssn/index.html', expect: ['Local Healthcare', 'Available only in Italian for now', 'FSE Electronic Health Record'] },
        { path: './out/en/guides/healthcare-and-ssn/autumn-flu-covid-vaccination/index.html', expect: ['Autumn 2026 vaccination', '199 284 284', 'courtesy translation'] },
        { path: './out/en/guides/work-and-unemployment/index.html', expect: ['Work, Employment Contracts', 'Available only in Italian for now', 'NASpI-COM Notification Kit'] },
        { path: './out/en/guides/workers-rights/index.html', expect: ['Workers’ Rights', 'Available only in Italian for now'] },
        { path: './out/en/guides/understanding-your-payslip/core-payslip-lines/index.html', expect: ['Core lines on your monthly payslip', 'Consolidated Law on Finance (TUF)', 'courtesy translation'] },
        { path: './out/en/templates/rental-contract-registration/index.html', expect: ['Rental Contract Registration Kit', 'For newcomers to Italy', 'courtesy translation'] },
        { path: './out/en/templates/online-resignation/index.html', expect: ['Online Resignation Kit', 'For newcomers to Italy', 'courtesy translation'] },
        { path: './out/en/guides/scams-and-phishing/index.html', expect: ['Scams and Phishing', 'How to Recognise Phishing'] },
        { path: './out/en/guides/scams-and-phishing/how-to-spot-fake-pagopa-notices/index.html', expect: ['How to Tell If a pagoPA Notice Is Genuine', '18-digit', 'courtesy translation'] },
        { path: './out/en/guides/specific-scam-cases/index.html', expect: ['Specific Scam Cases', 'Fake Courier'] },
        { path: './out/en/guides/specific-scam-cases/vinted-fake-support-sms-scam/index.html', expect: ['Vinted: The “Fake Support” Scam', 'Signs to watch for', 'Evidence to keep', 'courtesy translation'] },
        { path: './out/en/guides/bank-phishing-defence/recognise-bank-phishing/index.html', expect: ['How to Tell a Genuine Bank Notice from a Scam', 'toll-free', 'courtesy translation'] },
        { path: './out/en/guides/money-banking-and-scams/index.html', expect: ['Money, Banking and Scams', 'Available only in Italian for now', 'How to React to a Scam Bank Transfer'] },
        { path: './out/en/guides/money-banking-and-scams/dispute-a-paypal-payment/index.html', expect: ['How to Dispute a PayPal Payment', 'Consolidated Law on Finance (TUF)', 'courtesy translation'] },
    ];

    let failed = false;
    for (const check of checks) {
        if (!fs.existsSync(check.path)) {
            console.error(`  ❌ Missing build file: ${check.path}`);
            failed = true;
            continue;
        }
        const error = await validateRenderedPage(check.path, check.expect);
        if (error) {
            console.error(`  ❌ ${error}`);
            failed = true;
        } else {
            console.log(`  ✅ ${check.path} looks good`);
        }
    }

    if (failed) process.exit(1);
    console.log('\n✅ ALL RENDERED CONTENT VALIDATED.');
}

main();
