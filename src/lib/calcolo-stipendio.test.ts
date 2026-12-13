import test from 'node:test'
import assert from 'node:assert/strict'
import { calcolaStipendioNetto } from './calcolo-stipendio'

// Casi della tabella del handoff: Lombardia 1,4% + comunale 0,8%,
// contratto standard, nessun familiare, 13 mensilità.
const CASES = [
    { ral: 15000, imponibile: 13621.50, lorda: 3132.95, detrazione: 1955.00, cuneo: 0, esente: 721.94, integrativo: 1200, netta: 1177.95, netto: 14065.82, mese: 1081.99 },
    { ral: 22000, imponibile: 19978.20, lorda: 4594.99, detrazione: 2644.30, cuneo: 0, esente: 958.95, integrativo: 0, netta: 1950.68, netto: 18546.95, mese: 1426.69 },
    { ral: 30000, imponibile: 27243.00, lorda: 6265.89, detrazione: 2044.29, cuneo: 1000, esente: 0, integrativo: 0, netta: 3221.60, netto: 23422.06, mese: 1801.70 },
    // Nel foglio del handoff il netto annuo a 38.000 è 27.257,58 e l'IRPEF lorda a 45.000 è 10.685,28:
    // sono due celle arrotondate in modo incoerente. Il calcolo corretto dà 27.257,59 e 10.685,29.
    { ral: 38000, imponibile: 34507.80, lorda: 8587.57, detrazione: 1410.00, cuneo: 686.52, esente: 0, integrativo: 0, netta: 6491.04, netto: 27257.59, mese: 2096.74 },
    { ral: 45000, imponibile: 40864.50, lorda: 10685.29, detrazione: 793.13, cuneo: 0, esente: 0, integrativo: 0, netta: 9892.16, netto: 30073.32, mese: 2313.33 },
    { ral: 60000, imponibile: 54486.00, lorda: 15628.98, detrazione: 0, cuneo: 0, esente: 0, integrativo: 0, netta: 15628.98, netto: 37658.33, mese: 2896.79 },
]

for (const c of CASES) {
    test(`RAL ${c.ral}: netto annuo e mensile`, () => {
        const out = calcolaStipendioNetto({
            ral: c.ral,
            months: 13,
            contractType: 'standard',
            regionalRate: 0.014,
            municipalRate: 0.008,
        })
        assert.equal(out.taxableIncome, c.imponibile)
        assert.equal(out.grossIrpef, c.lorda)
        assert.equal(out.workDeduction, c.detrazione)
        assert.equal(out.cuneoDeduction, c.cuneo)
        assert.equal(out.esenteCuneo, c.esente)
        assert.equal(out.trattamentoIntegrativo, c.integrativo)
        assert.equal(out.netIrpef, c.netta)
        assert.equal(out.netAnnual, c.netto)
        assert.equal(out.netMonthly, c.mese)
    })
}
