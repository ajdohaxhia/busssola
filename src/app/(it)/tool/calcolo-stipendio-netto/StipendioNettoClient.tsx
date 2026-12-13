'use client'

import { useState, useMemo } from 'react'
import {
    Info,
} from 'lucide-react'
import { calcolaStipendioNetto } from '@/lib/calcolo-stipendio'
import { EN_NET_SALARY_TOOL } from '@/data/en/tools'
import type { Locale } from '@/i18n/locales'

const REGIONAL_RATES: Record<string, { name: string; nameEn: string; rate: number }> = {
    lombardia: { name: 'Lombardia', nameEn: 'Lombardy', rate: 0.014 },
    lazio: { name: 'Lazio', nameEn: 'Lazio', rate: 0.021 },
    veneto: { name: 'Veneto', nameEn: 'Veneto', rate: 0.015 },
    piemonte: { name: 'Piemonte', nameEn: 'Piedmont', rate: 0.021 },
    emilia: { name: 'Emilia-Romagna', nameEn: 'Emilia-Romagna', rate: 0.018 },
    campania: { name: 'Campania', nameEn: 'Campania', rate: 0.021 },
    toscana: { name: 'Toscana', nameEn: 'Tuscany', rate: 0.016 },
    sicilia: { name: 'Sicilia', nameEn: 'Sicily', rate: 0.017 },
    puglia: { name: 'Puglia', nameEn: 'Apulia', rate: 0.018 },
    liguria: { name: 'Liguria', nameEn: 'Liguria', rate: 0.017 },
    marche: { name: 'Marche', nameEn: 'Marche', rate: 0.017 },
    friuli: { name: 'Friuli-Venezia Giulia', nameEn: 'Friuli-Venezia Giulia', rate: 0.014 },
    abruzzo: { name: 'Abruzzo', nameEn: 'Abruzzo', rate: 0.017 },
    trentino: { name: 'Trentino-Alto Adige', nameEn: 'Trentino-South Tyrol', rate: 0.013 },
    umbria: { name: 'Umbria', nameEn: 'Umbria', rate: 0.017 },
    calabria: { name: 'Calabria', nameEn: 'Calabria', rate: 0.021 },
    sardegna: { name: 'Sardegna', nameEn: 'Sardinia', rate: 0.016 },
    molise: { name: 'Molise', nameEn: 'Molise', rate: 0.021 },
    basilicata: { name: 'Basilicata', nameEn: 'Basilicata', rate: 0.016 },
    aosta: { name: 'Valle d’Aosta', nameEn: 'Aosta Valley', rate: 0.012 },
}

const EN_COPY = {
    parametersHeading: 'Salary calculation parameters',
    parametersSub: 'Adjust the RAL and the settings to see the estimated net payslip instantly.',
    ralLabel: 'Gross Annual Salary (RAL)',
    frequentExamples: 'Common examples:',
    monthsLabel: 'Number of Monthly Instalments',
    contractLabel: 'Employment Contract',
    regionLabel: 'Region of residence',
    spouseLabel: 'Dependent spouse (annual income below €2,840.51 under art. 12 TUIR)',
    monthlyNetBadge: 'Over {months} months',
    monthlyNetLabel: 'Estimated Net Monthly Salary',
    perMonth: '/ month',
    monthlyNetNote:
        'Average estimated amount for each ordinary payslip. The thirteenth month (and any fourteenth month) has a similar net amount, but without monthly employee tax deductions.',
    annualNetLabel: 'Total Net Annual Income',
    perYear: '/ year',
    realTaxPressure: 'Real tax pressure: ',
    netShare: 'Net share: ',
    breakdownHeading: 'Composition and split of your RAL of {ral}',
    chartNet: 'Net in payslip: {amount} ({percent}%)',
    chartIvs: 'IVS pension contributions: {amount} ({percent}%)',
    chartTaxes: 'IRPEF and surcharges: {amount} ({percent}%)',
    netInPayslip: 'Net in payslip:',
    inpsIvs: 'INPS / IVS contributions:',
    irpefAndSurcharges: 'IRPEF and surcharges:',
    tableHeadItem: 'Payslip item',
    tableHeadAmount: 'Annual amount',
    tableHeadNotes: 'Legal reference and notes',
    rowRal: 'Gross Annual Salary (RAL)',
    rowRalNote: 'Annual contractual base agreed with the employer',
    rowIvs: '- IVS Social Security Contributions',
    rowIvsNote: '9.19% rate (5.84% for apprentices) paid for INPS pension purposes',
    rowTaxable: '= IRPEF Taxable Income',
    rowTaxableNote: 'Income on which the progressive IRPEF brackets are calculated',
    rowGrossIrpef: 'Gross IRPEF (23% / 33% / 43% brackets)',
    rowGrossIrpefNote: 'Tax calculated before tax deductions',
    rowWorkDeduction: '+ Employee Tax Deduction',
    rowWorkDeductionNote: 'Art. 13 TUIR, plus €65 between €25,000 and €35,000; decreasing to zero at €50,000',
    rowCuneo: '+ Additional fiscal wedge deduction',
    rowCuneoNote: '€1,000 from €20,000 to €32,000; then 1,000 × (40,000 − income) / 8,000 up to €40,000',
    rowExempt: '+ Exempt fiscal wedge allowance (not taxed)',
    rowExemptNote: '7.1% up to €8,500; 5.3% up to €15,000; 4.8% up to €20,000. Added to net pay',
    rowIntegrative: '+ Supplementary tax treatment',
    rowIntegrativeNote: '€1,200 if income is up to €15,000 and gross IRPEF exceeds the work deduction minus €75',
    rowSpouse: '+ Dependent Spouse Deduction',
    rowSpouseNote: 'Art. 12 TUIR for a spouse with personal income up to €2,840.51',
    rowNetIrpef: '- Effective Net IRPEF',
    rowNetIrpefNote: 'Effective net tax withheld monthly from the payslip',
    rowSurcharges: '- Regional and Municipal Surcharges',
    rowSurchargesNote: 'Regional surcharge ({region}) + municipal surcharge (~0.8%)',
    rowNetAnnual: '= Net Annual Salary',
    rowNetAnnualNote: 'Total received in the year: includes the exempt allowance and supplementary treatment, which are not taxed',
    childrenTitle: 'Note on dependent children and the Universal Child Allowance:',
    childrenBodyBefore:
        'Since 1 March 2022, IRPEF tax deductions for dependent children up to age 21 have been replaced by the',
    childrenBodyStrong: 'Assegno Unico e Universale',
    childrenBodyAfter:
        'paid directly by INPS to your bank account rather than through the employer’s payslip. For this reason it does not appear as a tax deduction on the payslip.',
    transparencyTitle: 'Methodological transparency note:',
} as const

export function StipendioNettoClient({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const en = EN_COPY
    const [ral, setRal] = useState<number>(30000)
    const [months, setMonths] = useState<number>(13)
    const [contractType, setContractType] = useState<'standard' | 'apprendistato'>('standard')
    const [selectedRegion, setSelectedRegion] = useState<string>('lombardia')
    const [hasDependentSpouse, setHasDependentSpouse] = useState<boolean>(false)

    const calculation = useMemo(() => {
        const regRate = REGIONAL_RATES[selectedRegion]?.rate || 0.017
        const result = calcolaStipendioNetto({
            ral,
            months,
            contractType,
            regionalRate: regRate,
            municipalRate: 0.008,
            hasDependentSpouse,
        })
        return {
            ...result,
            // Costo aziendale indicativo (RAL + contributi c/azienda ~28% + TFR 7,41% + INAIL ~2%)
            companyCost: ral * 1.34,
        }
    }, [ral, months, contractType, selectedRegion, hasDependentSpouse])

    // Le somme esenti e il trattamento integrativo si aggiungono al netto:
    // il grafico va normalizzato per non superare il 100%.
    const chartScale = Math.max(100, calculation.totalPercent)

    const formatCur = (val: number) => {
        return new Intl.NumberFormat(isEn ? 'en-GB' : 'it-IT', {
            style: 'currency',
            currency: 'EUR',
            maximumFractionDigits: 0,
        }).format(val)
    }

    const formatCurDec = (val: number) => {
        return new Intl.NumberFormat(isEn ? 'en-GB' : 'it-IT', {
            style: 'currency',
            currency: 'EUR',
            maximumFractionDigits: 2,
        }).format(val)
    }

    return (
        <div className="space-y-10">
            {/* Input Form Panel */}
            <div className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6 shadow-sm">
                <div className="border-b border-border/50 pb-4">
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        {isEn ? en.parametersHeading : 'Parametri di calcolo dello stipendio'}
                    </h2>
                    <p className="text-xs md:text-sm text-secondary mt-1">
                        {isEn
                            ? en.parametersSub
                            : 'Regola la RAL e le impostazioni per visualizzare immediatamente la busta paga netta stimata.'}
                    </p>
                </div>

                <div className="space-y-4">
                    {/* RAL Input + Slider */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label htmlFor="ral-input" className="text-xs md:text-sm font-semibold text-foreground">
                                {isEn ? en.ralLabel : 'Retribuzione Annua Lorda (RAL)'}
                            </label>
                            <div className="flex items-center gap-1 bg-surface-muted px-3 py-1 rounded-lg border border-border">
                                <span className="text-sm md:text-base font-bold text-primary font-mono">
                                    {formatCur(ral)}
                                </span>
                            </div>
                        </div>

                        <input
                            id="ral-slider"
                            type="range"
                            min={10000}
                            max={120000}
                            step={1000}
                            value={ral}
                            onChange={(e) => setRal(Number(e.target.value))}
                            className="w-full h-2 bg-surface-muted rounded-lg appearance-none cursor-pointer accent-primary"
                        />
                        <div className="flex justify-between text-[11px] text-muted mt-1 font-mono">
                            <span>{formatCur(10000)}</span>
                            <span>{formatCur(30000)}</span>
                            <span>{formatCur(60000)}</span>
                            <span>{formatCur(90000)}</span>
                            <span>{formatCur(120000)}</span>
                        </div>
                    </div>

                    {/* Quick RAL buttons */}
                    <div className="flex flex-wrap gap-2 text-xs">
                        <span className="text-muted self-center text-[11px]">{isEn ? en.frequentExamples : 'Esempi frequenti:'}</span>
                        {[22000, 25000, 28000, 32000, 35000, 45000].map((v) => (
                            <button
                                key={v}
                                type="button"
                                onClick={() => setRal(v)}
                                className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-all ${
                                    ral === v
                                        ? 'bg-primary text-primary-foreground border-primary font-semibold'
                                        : 'bg-surface hover:bg-surface-muted border-border text-foreground'
                                }`}
                            >
                                {isEn ? `€${v / 1000}k` : `${v / 1000}k €`}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-border/50">
                        {/* Mensilità */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-foreground block">
                                {isEn ? en.monthsLabel : 'Numero Mensilità'}
                            </label>
                            <div className="flex gap-2">
                                {[12, 13, 14].map((m) => (
                                    <button
                                        key={m}
                                        type="button"
                                        onClick={() => setMonths(m)}
                                        className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                                            months === m
                                                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                                                : 'bg-surface hover:bg-surface-muted border-border text-foreground'
                                        }`}
                                    >
                                        {isEn
                                            ? `${m} ${m === 12 ? '' : m === 13 ? '(+13th)' : '(+14th)'}`
                                            : `${m} ${m === 12 ? '' : m === 13 ? '(+13a)' : '(+14a)'}`}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Tipo Contratto */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-foreground block">
                                {isEn ? en.contractLabel : 'Inquadramento Lavorativo'}
                            </label>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => setContractType('standard')}
                                    className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                                        contractType === 'standard'
                                            ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                                            : 'bg-surface hover:bg-surface-muted border-border text-foreground'
                                    }`}
                                >
                                    {isEn ? 'Standard (IVS 9.19%)' : 'Standard (IVS 9,19%)'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setContractType('apprendistato')}
                                    className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                                        contractType === 'apprendistato'
                                            ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                                            : 'bg-surface hover:bg-surface-muted border-border text-foreground'
                                    }`}
                                >
                                    {isEn ? 'Apprentice (5.84%)' : 'Apprendista (5,84%)'}
                                </button>
                            </div>
                        </div>

                        {/* Regione */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-foreground block">
                                {isEn ? en.regionLabel : 'Regione di residenza'}
                            </label>
                            <select
                                value={selectedRegion}
                                onChange={(e) => setSelectedRegion(e.target.value)}
                                className="w-full px-3 py-1.5 text-xs bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                                {Object.entries(REGIONAL_RATES).map(([key, reg]) => (
                                    <option key={key} value={key}>
                                        {isEn ? reg.nameEn : reg.name} ({(isEn ? 'surcharge' : "addizionale")} ~{(reg.rate * 100).toFixed(2)}%)
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Familiari a carico */}
                    <div className="pt-2">
                        <label className="flex items-center gap-2 p-2.5 rounded-lg border border-border bg-surface hover:bg-surface-muted cursor-pointer text-xs">
                            <input
                                type="checkbox"
                                checked={hasDependentSpouse}
                                onChange={(e) => setHasDependentSpouse(e.target.checked)}
                                className="rounded border-border text-primary focus:ring-primary"
                            />
                            <span>
                                {isEn
                                    ? en.spouseLabel
                                    : 'Coniuge a carico (reddito annuo inferiore a 2.840,51€ ex art. 12 TUIR)'}
                            </span>
                        </label>
                    </div>
                </div>
            </div>

            {/* Results Display Hero */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface border-2 border-primary/60 rounded-2xl p-6 md:p-8 space-y-3 shadow-md relative overflow-hidden">
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded text-[11px] font-semibold bg-primary/10 text-primary">
                        {isEn ? en.monthlyNetBadge.replace('{months}', String(months)) : `Su ${months} mensilità`}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-muted">
                        {isEn ? en.monthlyNetLabel : 'Stipendio Netto Mensile Stimato'}
                    </span>
                    <div className="text-4xl md:text-5xl font-display font-bold text-foreground">
                        {formatCur(calculation.netMonthly)}
                        <span className="text-lg md:text-xl text-muted font-normal"> {isEn ? en.perMonth : '/ mese'}</span>
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                        {isEn
                            ? en.monthlyNetNote
                            : 'Importo medio stimato per ciascun cedolino ordinario. La tredicesima (ed eventuale quattordicesima) ha un importo netto affine, ma privo di detrazioni da lavoro dipendente mensili.'}
                    </p>
                </div>

                <div className="bg-surface border border-border rounded-2xl p-6 md:p-8 space-y-3 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted">
                        {isEn ? en.annualNetLabel : 'Reddito Netto Annuo Totale'}
                    </span>
                    <div className="text-4xl md:text-5xl font-display font-bold text-foreground">
                        {formatCur(calculation.netAnnual)}
                        <span className="text-lg md:text-xl text-muted font-normal"> {isEn ? en.perYear : '/ anno'}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-secondary pt-1">
                        <div>
                            <span>{isEn ? en.realTaxPressure : 'Pressione fiscale reale: '}</span>
                            <strong className="text-foreground font-semibold">
                                {((1 - calculation.netAnnual / ral) * 100).toFixed(1)}%
                            </strong>
                        </div>
                        <div>
                            <span>{isEn ? en.netShare : 'Quota netta: '}</span>
                            <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">
                                {calculation.netPercent.toFixed(1)}%
                            </strong>
                        </div>
                    </div>
                </div>
            </div>

            {/* Breakdown Visual Bar */}
            <div className="bg-surface border border-border rounded-xl p-6 space-y-3 shadow-sm">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {isEn
                        ? en.breakdownHeading.replace('{ral}', formatCur(ral))
                        : `Composizione e ripartizione della tua RAL di ${formatCur(ral)}`}
                </h3>
                <div className="w-full h-5 bg-surface-muted rounded-full overflow-hidden flex">
                    <div
                        style={{ width: `${(calculation.netPercent / chartScale) * 100}%` }}
                        className="bg-emerald-500 h-full transition-all duration-300"
                        title={isEn
                            ? en.chartNet.replace('{amount}', formatCur(calculation.netAnnual)).replace('{percent}', calculation.netPercent.toFixed(1))
                            : `Stipendio Netto: ${formatCur(calculation.netAnnual)} (${calculation.netPercent.toFixed(1)}%)`}
                    />
                    <div
                        style={{ width: `${(calculation.ivsPercent / chartScale) * 100}%` }}
                        className="bg-blue-500 h-full transition-all duration-300"
                        title={isEn
                            ? en.chartIvs.replace('{amount}', formatCur(calculation.ivsContributions)).replace('{percent}', calculation.ivsPercent.toFixed(1))
                            : `Contributi IVS Pensione: ${formatCur(calculation.ivsContributions)} (${calculation.ivsPercent.toFixed(1)}%)`}
                    />
                    <div
                        style={{ width: `${(calculation.taxesPercent / chartScale) * 100}%` }}
                        className="bg-amber-500 h-full transition-all duration-300"
                        title={isEn
                            ? en.chartTaxes.replace('{amount}', formatCur(calculation.netIrpef + calculation.totalAddizionali)).replace('{percent}', calculation.taxesPercent.toFixed(1))
                            : `Imposte IRPEF + Addizionali: ${formatCur(calculation.netIrpef + calculation.totalAddizionali)} (${calculation.taxesPercent.toFixed(1)}%)`}
                    />
                </div>
                <div className="flex flex-wrap gap-4 text-xs pt-1">
                    <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-emerald-500" />
                        <span className="text-secondary">
                            {isEn ? en.netInPayslip : 'Netto in busta:'} <strong>{formatCur(calculation.netAnnual)}</strong> ({calculation.netPercent.toFixed(1)}%)
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-blue-500" />
                        <span className="text-secondary">
                            {isEn ? en.inpsIvs : 'Contributi INPS / IVS:'} <strong>{formatCur(calculation.ivsContributions)}</strong> ({calculation.ivsPercent.toFixed(1)}%)
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-amber-500" />
                        <span className="text-secondary">
                            {isEn ? en.irpefAndSurcharges : 'IRPEF e Addizionali:'} <strong>{formatCur(calculation.netIrpef + calculation.totalAddizionali)}</strong> ({calculation.taxesPercent.toFixed(1)}%)
                        </span>
                    </div>
                </div>
            </div>

            {/* Detailed Accounting Table */}
            <div className="overflow-x-auto border border-border rounded-xl bg-surface shadow-sm">
                <table className="w-full text-left text-xs md:text-sm border-collapse">
                    <thead>
                        <tr className="border-b border-border bg-surface-muted/60 text-xs font-semibold text-foreground uppercase tracking-wider">
                            <th scope="col" className="p-4">{isEn ? en.tableHeadItem : 'Voce della Busta Paga'}</th>
                            <th scope="col" className="p-4 w-40 text-right">{isEn ? en.tableHeadAmount : 'Importo Annuo'}</th>
                            <th scope="col" className="p-4 hidden md:table-cell">{isEn ? en.tableHeadNotes : 'Riferimento Normativo e Note'}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                        <tr className="hover:bg-surface-muted/20">
                            <td className="p-4 font-semibold text-foreground">{isEn ? en.rowRal : 'Retribuzione Annua Lorda (RAL)'}</td>
                            <td className="p-4 text-right font-mono font-semibold">{formatCurDec(ral)}</td>
                            <td className="p-4 text-secondary text-xs hidden md:table-cell">{isEn ? en.rowRalNote : 'Base contrattuale annua pattuita con il datore di lavoro'}</td>
                        </tr>
                        <tr className="hover:bg-surface-muted/20 text-red-600 dark:text-red-400">
                            <td className="p-4 font-semibold">{isEn ? en.rowIvs : '- Contributi Previdenziali IVS'}</td>
                            <td className="p-4 text-right font-mono font-semibold">-{formatCurDec(calculation.ivsContributions)}</td>
                            <td className="p-4 text-secondary text-xs hidden md:table-cell">{isEn ? en.rowIvsNote : 'Aliquota 9,19% (5,84% apprendisti) versata a fini pensionistici INPS'}</td>
                        </tr>
                        <tr className="hover:bg-surface-muted/20 bg-surface-muted/30">
                            <td className="p-4 font-semibold text-foreground">{isEn ? en.rowTaxable : '= Imponibile Fiscale IRPEF'}</td>
                            <td className="p-4 text-right font-mono font-semibold text-primary">{formatCurDec(calculation.taxableIncome)}</td>
                            <td className="p-4 text-secondary text-xs hidden md:table-cell">{isEn ? en.rowTaxableNote : 'Reddito su cui vengono calcolate le aliquote IRPEF a scaglioni'}</td>
                        </tr>
                        <tr className="hover:bg-surface-muted/20 text-muted">
                            <td className="p-4">{isEn ? en.rowGrossIrpef : 'IRPEF Lorda (Scaglioni 23% / 33% / 43%)'}</td>
                            <td className="p-4 text-right font-mono">{formatCurDec(calculation.grossIrpef)}</td>
                            <td className="p-4 text-secondary text-xs hidden md:table-cell">{isEn ? en.rowGrossIrpefNote : 'Imposta calcolata al lordo delle detrazioni fiscali'}</td>
                        </tr>
                        <tr className="hover:bg-surface-muted/20 text-emerald-600 dark:text-emerald-400">
                            <td className="p-4 font-semibold">{isEn ? en.rowWorkDeduction : '+ Detrazioni Lavoro Dipendente'}</td>
                            <td className="p-4 text-right font-mono font-semibold">+{formatCurDec(calculation.workDeduction)}</td>
                            <td className="p-4 text-secondary text-xs hidden md:table-cell">{isEn ? en.rowWorkDeductionNote : 'Art. 13 TUIR, più 65€ tra 25.000€ e 35.000€; decrescente fino ad azzerarsi a 50.000€'}</td>
                        </tr>
                        {calculation.cuneoDeduction > 0 && (
                            <tr className="hover:bg-surface-muted/20 text-emerald-600 dark:text-emerald-400">
                                <td className="p-4 font-semibold">{isEn ? en.rowCuneo : '+ Ulteriore detrazione cuneo fiscale'}</td>
                                <td className="p-4 text-right font-mono font-semibold">+{formatCurDec(calculation.cuneoDeduction)}</td>
                                <td className="p-4 text-secondary text-xs hidden md:table-cell">{isEn ? en.rowCuneoNote : '1.000€ da 20.000€ a 32.000€; poi 1.000 × (40.000 − reddito) / 8.000 fino a 40.000€'}</td>
                            </tr>
                        )}
                        {calculation.esenteCuneo > 0 && (
                            <tr className="hover:bg-surface-muted/20 text-emerald-600 dark:text-emerald-400">
                                <td className="p-4 font-semibold">{isEn ? en.rowExempt : '+ Somma esente cuneo fiscale (non tassata)'}</td>
                                <td className="p-4 text-right font-mono font-semibold">+{formatCurDec(calculation.esenteCuneo)}</td>
                                <td className="p-4 text-secondary text-xs hidden md:table-cell">{isEn ? en.rowExemptNote : '7,1% fino a 8.500€; 5,3% fino a 15.000€; 4,8% fino a 20.000€. Si aggiunge al netto'}</td>
                            </tr>
                        )}
                        {calculation.trattamentoIntegrativo > 0 && (
                            <tr className="hover:bg-surface-muted/20 text-emerald-600 dark:text-emerald-400">
                                <td className="p-4 font-semibold">{isEn ? en.rowIntegrative : '+ Trattamento integrativo'}</td>
                                <td className="p-4 text-right font-mono font-semibold">+{formatCurDec(calculation.trattamentoIntegrativo)}</td>
                                <td className="p-4 text-secondary text-xs hidden md:table-cell">
                                    {isEn
                                        ? en.rowIntegrativeNote
                                        : '1.200€ se il reddito è fino a 15.000€ e l’IRPEF lorda supera la detrazione lavoro meno 75€'}
                                </td>
                            </tr>
                        )}
                        {hasDependentSpouse && (
                            <tr className="hover:bg-surface-muted/20 text-emerald-600 dark:text-emerald-400">
                                <td className="p-4 font-semibold">{isEn ? en.rowSpouse : '+ Detrazione Coniuge a Carico'}</td>
                                <td className="p-4 text-right font-mono font-semibold">+{formatCurDec(calculation.spouseDeduction)}</td>
                                <td className="p-4 text-secondary text-xs hidden md:table-cell">{isEn ? en.rowSpouseNote : 'Art. 12 TUIR per coniuge con reddito personale entro 2.840,51€'}</td>
                            </tr>
                        )}
                        <tr className="hover:bg-surface-muted/20 text-red-600 dark:text-red-400">
                            <td className="p-4 font-semibold">{isEn ? en.rowNetIrpef : '- IRPEF Netta Effettiva'}</td>
                            <td className="p-4 text-right font-mono font-semibold">-{formatCurDec(calculation.netIrpef)}</td>
                            <td className="p-4 text-secondary text-xs hidden md:table-cell">{isEn ? en.rowNetIrpefNote : 'Imposta netta effettiva trattenuta mensilmente in busta paga'}</td>
                        </tr>
                        <tr className="hover:bg-surface-muted/20 text-red-600 dark:text-red-400">
                            <td className="p-4 font-semibold">{isEn ? en.rowSurcharges : '- Addizionali Regionale e Comunale'}</td>
                            <td className="p-4 text-right font-mono font-semibold">-{formatCurDec(calculation.totalAddizionali)}</td>
                            <td className="p-4 text-secondary text-xs hidden md:table-cell">
                                {isEn
                                    ? en.rowSurchargesNote.replace('{region}', REGIONAL_RATES[selectedRegion]?.nameEn ?? '')
                                    : `Addizionale Regionale (${REGIONAL_RATES[selectedRegion]?.name}) + Addizionale Comunale (~0,8%)`}
                            </td>
                        </tr>
                        <tr className="hover:bg-surface-muted/40 bg-primary/10 text-primary font-bold text-base">
                            <td className="p-4">{isEn ? en.rowNetAnnual : '= Stipendio Netto Annuo'}</td>
                            <td className="p-4 text-right font-mono">{formatCurDec(calculation.netAnnual)}</td>
                            <td className="p-4 text-secondary text-xs hidden md:table-cell">{isEn ? en.rowNetAnnualNote : 'Totale percepito nell’anno: include somma esente e trattamento integrativo, che non sono tassati'}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Note on Children and Assegno Unico */}
            <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-500/10 text-xs text-blue-950 dark:text-blue-100 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                    <strong className="font-semibold text-blue-900 dark:text-blue-200">
                        {isEn ? en.childrenTitle : 'Nota sui figli a carico e Assegno Unico:'}
                    </strong>
                    <p className="text-blue-900/80 dark:text-blue-200/80 leading-relaxed">
                        {isEn ? (
                            <>
                                {en.childrenBodyBefore} <strong>{en.childrenBodyStrong}</strong> {en.childrenBodyAfter}
                            </>
                        ) : (
                            <>
                                Dal 1° marzo 2022 le detrazioni fiscali IRPEF per i figli a carico fino a 21 anni sono state sostituite dall&apos;<strong>Assegno Unico e Universale</strong> erogato direttamente dall&apos;INPS sul conto corrente e non tramite la busta paga del datore di lavoro. Per questo motivo non compaiono come detrazione fiscale nel cedolino.
                            </>
                        )}
                    </p>
                </div>
            </div>

            {/* Educational Disclaimer */}
            <div className="p-4 rounded-xl border border-border/70 bg-surface-muted text-xs text-secondary space-y-1.5">
                <strong className="text-foreground font-semibold">{isEn ? en.transparencyTitle : 'Nota di trasparenza metodologica:'}</strong>
                <p className="leading-relaxed">
                    {isEn ? EN_NET_SALARY_TOOL.disclaimerBody : 'Questo simulatore applica le aliquote IRPEF 2026 a 3 scaglioni (23%, 33%, 43%), le formule dell’art. 13 TUIR e il taglio del cuneo fiscale (L. 207/2024): ulteriore detrazione fino a 40.000€, somma esente fino a 20.000€ e trattamento integrativo. È una stima: le addizionali regionali e comunali nel file sono aliquote medie uniche, mentre molte Regioni e Comuni usano scaglioni e soglie di esenzione. Non tiene conto di TFR a tassazione separata, indennità di trasferta, fringe benefit o detrazioni per altri familiari.'}
                </p>
            </div>
        </div>
    )
}
