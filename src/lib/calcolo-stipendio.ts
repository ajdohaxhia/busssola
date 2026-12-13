// Calcolo dello stipendio netto da RAL.
// Regole 2026: IRPEF 23% / 33% / 43% (L. 199/2025, art. 1 comma 3),
// detrazioni lavoro dipendente art. 13 TUIR con +65 € tra 25.000 e 35.000 €,
// taglio del cuneo fiscale (L. 207/2024, art. 1 commi 4-9).

export interface StipendioInput {
    ral: number
    months: number
    contractType: 'standard' | 'apprendistato'
    regionalRate: number
    municipalRate?: number
    hasDependentSpouse?: boolean
}

export interface StipendioResult {
    ivsRate: number
    ivsContributions: number
    taxableIncome: number
    grossIrpef: number
    workDeduction: number
    cuneoDeduction: number
    spouseDeduction: number
    totalDeductions: number
    netIrpef: number
    regionalTax: number
    municipalTax: number
    totalAddizionali: number
    esenteCuneo: number
    trattamentoIntegrativo: number
    netAnnual: number
    netMonthly: number
    netPercent: number
    ivsPercent: number
    taxesPercent: number
    totalPercent: number
}

export const round2 = (value: number): number => Math.round((value + Number.EPSILON) * 100) / 100

export function calcolaStipendioNetto(input: StipendioInput): StipendioResult {
    const { ral, months, contractType, regionalRate } = input
    const municipalRate = input.municipalRate ?? 0.008

    const ivsRate = contractType === 'apprendistato' ? 0.0584 : 0.0919
    const ivsContributions = ral * ivsRate
    const taxableIncome = Math.max(0, ral - ivsContributions)

    // IRPEF lorda a scaglioni 2026.
    let grossIrpef = 0
    if (taxableIncome <= 28000) {
        grossIrpef = taxableIncome * 0.23
    } else if (taxableIncome <= 50000) {
        grossIrpef = 28000 * 0.23 + (taxableIncome - 28000) * 0.33
    } else {
        grossIrpef = 28000 * 0.23 + 22000 * 0.33 + (taxableIncome - 50000) * 0.43
    }

    // Detrazione lavoro dipendente (art. 13 TUIR) + 65 € (L. 207/2024).
    let workDeduction = 0
    if (taxableIncome <= 15000) {
        workDeduction = 1955
    } else if (taxableIncome <= 28000) {
        workDeduction = 1910 + 1190 * ((28000 - taxableIncome) / 13000)
    } else if (taxableIncome <= 50000) {
        workDeduction = 1910 * ((50000 - taxableIncome) / 22000)
    }
    if (taxableIncome > 25000 && taxableIncome <= 35000) {
        workDeduction += 65
    }

    // Ulteriore detrazione del cuneo fiscale.
    let cuneoDeduction = 0
    if (taxableIncome > 20000 && taxableIncome <= 32000) {
        cuneoDeduction = 1000
    } else if (taxableIncome > 32000 && taxableIncome <= 40000) {
        cuneoDeduction = 1000 * ((40000 - taxableIncome) / 8000)
    }

    // Detrazione coniuge a carico (art. 12 TUIR).
    let spouseDeduction = 0
    if (input.hasDependentSpouse) {
        if (taxableIncome <= 15000) {
            spouseDeduction = 800 - 110 * (taxableIncome / 15000)
        } else if (taxableIncome <= 40000) {
            spouseDeduction = 690
        } else if (taxableIncome <= 80000) {
            spouseDeduction = 690 * ((80000 - taxableIncome) / 40000)
        }
    }

    const netIrpef = Math.max(0, grossIrpef - workDeduction - cuneoDeduction - spouseDeduction)

    // Somma esente del cuneo: percentuale sull'intero reddito di lavoro, non a scaglioni.
    let esenteCuneo = 0
    if (taxableIncome <= 20000) {
        const rate = taxableIncome <= 8500 ? 0.071 : taxableIncome <= 15000 ? 0.053 : 0.048
        esenteCuneo = taxableIncome * rate
    }

    // Trattamento integrativo (DL 3/2020).
    let trattamentoIntegrativo = 0
    if (taxableIncome <= 15000 && grossIrpef > workDeduction - 75) {
        trattamentoIntegrativo = 1200
    }

    const regionalTax = taxableIncome * regionalRate
    const municipalTax = taxableIncome * municipalRate

    const r = round2
    const netIrpefR = r(netIrpef)
    const regionalR = r(regionalTax)
    const municipalR = r(municipalTax)
    const totalAddizionali = r(regionalR + municipalR)
    const esenteR = r(esenteCuneo)
    const integrativoR = r(trattamentoIntegrativo)

    const netAnnual = Math.max(0, r(r(taxableIncome) - netIrpefR - totalAddizionali + esenteR + integrativoR))
    const netMonthly = months > 0 ? r(netAnnual / months) : 0

    const ivsR = r(ivsContributions)
    const taxes = r(netIrpefR + totalAddizionali)
    const netPercent = ral > 0 ? ((netAnnual / ral) * 100) : 0
    const ivsPercent = ral > 0 ? ((ivsR / ral) * 100) : 0
    const taxesPercent = ral > 0 ? ((taxes / ral) * 100) : 0

    return {
        ivsRate,
        ivsContributions: ivsR,
        taxableIncome: r(taxableIncome),
        grossIrpef: r(grossIrpef),
        workDeduction: r(workDeduction),
        cuneoDeduction: r(cuneoDeduction),
        spouseDeduction: r(spouseDeduction),
        totalDeductions: r(workDeduction + cuneoDeduction + spouseDeduction),
        netIrpef: netIrpefR,
        regionalTax: regionalR,
        municipalTax: municipalR,
        totalAddizionali,
        esenteCuneo: esenteR,
        trattamentoIntegrativo: integrativoR,
        netAnnual,
        netMonthly,
        netPercent,
        ivsPercent,
        taxesPercent,
        totalPercent: netPercent + ivsPercent + taxesPercent,
    }
}
