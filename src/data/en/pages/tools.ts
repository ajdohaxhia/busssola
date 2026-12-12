export const EN_TOOLS_HUB = {
    seoTitle: 'Free Calculators & Civic Tools in English — Busssola',
    seoDescription:
        'Privacy-first interactive tools running locally in your browser: Italian household electricity cost simulator aligned with ENEA & ARERA data, plus Italian-only tax and benefit calculators.',
    keywords: [
        'Italy electricity cost calculator kWh',
        'Italian civic calculators English',
        'household appliance cost simulator Italy ARERA',
    ],
    badge: 'Free Civic Tools',
    title: 'Simulators and Decision Tools',
    description:
        'Independent, practical calculators for daily household, work and administrative decisions. No personal data is ever stored: every calculation runs 100% locally inside your browser.',
    courtesyNotice:
        'This is a courtesy translation. Official Italian sources prevail. Because statutory 2026 IRPEF brackets, ISEE bonus thresholds and official .gov.it links are currently awaiting update in four Italian calculators, only the Electricity Cost Simulator is published in English right now.',
    privacyStrong: 'Full privacy guaranteed: ',
    privacyBody:
        'None of the figures you enter (electricity consumption, income or household size) are saved to any server or shared with third parties. All calculations stay strictly on your device.',
    enAvailableHeading: 'Available in English',
    itOnlyHeading: 'Available only in Italian for now',
    itOnlyIntro:
        'These four Italian calculators stay in Italian until their 2026 statutory rates (33% IRPEF second bracket under Budget Law 199/2025, updated ADI/SFL thresholds) and official portal links are updated:',
    estimatedTimePrefix: 'Estimated time:',
    openToolCta: 'Open tool',
    openInItalianCta: 'Open in Italian',
    electricityTool: {
        id: 'calcolo-consumo-elettrico',
        title: 'Household Electricity Cost Calculator',
        category: 'Home & Energy',
        badge: 'ARERA Bill Estimate',
        time: '1 minute',
        summary:
            'How much does your air conditioner, washing machine or electric water heater really cost in summer or winter? Pick your appliances, set daily usage hours and estimate monthly and annual kWh and euro costs with ENEA energy-saving tips.',
        href: '/tool/calcolo-consumo-elettrico/',
    },
    heldBackTools: [
        {
            id: 'calcolo-stipendio-netto',
            title: 'Net Salary Calculator from Gross RAL',
            category: 'Work & Tax',
            time: '1 minute',
            summary:
                'Simulates monthly and annual take-home pay from gross annual salary (RAL). Held in Italian while the 2026 Budget Law 33% second IRPEF rate replaces the 2024–2025 35% bracket.',
            href: '/tool/calcolo-stipendio-netto/',
        },
        {
            id: 'calcolo-tredicesima',
            title: 'Net 13th-Month Pay (Tredicesima) Calculator',
            category: 'Work & Tax',
            time: '1 minute',
            summary:
                'Estimates net December 13th-month pay from monthly gross or RAL. Held in Italian while the 33% IRPEF bracket is updated, the expired 2024 Bonus Natale toggle is retired and broken INPS/MEF links (HTTP 404) are replaced.',
            href: '/tool/calcolo-tredicesima/',
        },
        {
            id: 'trova-bonus',
            title: 'Benefits & ISEE Allowances Finder',
            category: 'Family & Support',
            time: '2 minutes',
            summary:
                '5-step household questionnaire matching Italian public allowances. Held in Italian while 2025–2026 ADI (€10,140 ISEE), SFL (€500/month, €10,140 ISEE) and ARERA Bonus Sociale (€9,796) thresholds and INPS links are updated.',
            href: '/tool/trova-bonus/',
        },
        {
            id: 'trova-procedura',
            title: 'Official Procedure Finder',
            category: 'Documents & Procedures',
            time: '30 seconds',
            summary:
                'Quick action checklist and official portal finder for CIE, SPID, ANPR, NASpI and resignations. Held in Italian while broken SPID/INPS/Cliclavoro portal links (HTTP 404) are replaced.',
            href: '/tool/trova-procedura/',
        },
    ],
    methodTitle: 'How Busssola tools are designed',
    methodBody:
        'All calculation engines follow published public rules and benchmarks: Italian tax simulators model Art. 13 of the Consolidated Income Tax Act (TUIR), benefit filters map INPS and MASAF criteria, and electricity consumption estimates use average ENEA and ARERA residential benchmark figures with no opaque tracking.',
    methodLinkLabel: 'Editorial and technical method ↗',
    sourcesLinkLabel: 'Official Italian sources archive ↗',
}

export const EN_ELECTRICITY_CALCULATOR = {
    seoTitle: 'Electricity Cost Calculator in kWh & Euros (Italy) — Busssola',
    seoDescription:
        'Estimate monthly and annual household electricity bills in Italy across air conditioning, washing machine, fridge and water heater in kWh and euros with ENEA saving tips.',
    keywords: [
        'electricity cost calculator Italy',
        'kWh cost household appliances Italy',
        'air conditioner electricity cost euro',
        'ARERA electricity tariff estimator',
        'ENEA home energy saving tips Italy',
    ],
    breadcrumbAll: 'All tools',
    breadcrumbCurrent: 'Electricity Cost Calculator',
    badge: 'Energy Simulator',
    title: 'Household Appliance Electricity Cost Calculator',
    description:
        'Select your household appliances and calculate an immediate monthly and annual bill estimate based on your cost per kilowatt-hour (€/kWh). Includes practical ENEA tips to cut consumption without sacrificing comfort.',
    courtesyNotice:
        'This is a courtesy translation. Educational tool only, based on average residential figures from ENEA and ARERA; check your actual electricity supply contract (scheda di confrontabilità / sintesi offerte) for exact billing rates. Official Italian sources prevail.',
    tariffHeading: 'Energy Tariff & Cost per kWh',
    tariffSub:
        'All-in residential electricity unit costs in Italy (including network charges and excise duties) typically range between €0.22 and €0.30/kWh.',
    appliedCostLabel: 'Applied rate',
    adjustLabel: 'Adjust cost per kilowatt-hour (€/kWh)',
    scaleLabels: ['€0.15 (Low tariff offers)', '€0.25 (ARERA average)', '€0.35', '€0.50 (Peak vulnerable/protected tariff)'],
    monthlyCardTitle: 'Estimated Monthly Electricity Spend',
    perMonth: '/ month',
    monthlySummaryBefore: 'Equal to estimated consumption of',
    monthlySummaryAfter: 'per month for the selected appliances.',
    annualCardTitle: 'Total Annual Electricity Spend',
    perYear: '/ year',
    annualSummaryBefore: 'Estimated overall annual consumption of',
    annualSummaryAfter: 'across the year.',
    selectorHeading: 'Select your household appliances and daily usage',
    selectorSub: 'Toggle the devices you use at home and adjust average daily hours or wash cycles.',
    resetLabel: 'Reset',
    avgPowerPrefix: 'Average power draw: ~',
    avgPowerUnitWatt: 'Watts',
    unitLabels: { ore: 'hours', cicli: 'cycles' } as Record<'ore' | 'cicli', string>,
    dailyUseLabel: 'Daily use:',
    dailyRateLabels: { ore: 'hours/day', cicli: 'cycles/day' } as Record<'ore' | 'cicli', string>,
    annualCostLabel: 'Annual cost',
    eneaTipPrefix: 'ENEA tip: ',
    rankingHeading: 'Ranking of your most expensive appliances',
    perYearUnit: 'kWh/year',
    ofTotalLabel: 'of total',
    footerText: 'Average power consumption benchmarks aligned with publications by ENEA and ARERA (Italy’s Energy Regulatory Authority).',
    footerGuideLink: 'Smart-home and energy-saving guide ↗',
    appliances: {
        condizionatore: {
            name: 'Inverter Air Conditioner / Climate Unit (9,000–12,000 BTU)',
            efficiencyTip:
                'Set the indoor target no more than 5–6°C below outdoor temperature and avoid going below 25°C in summer. Using “Dehumidifier” mode can cut power draw by up to 30%.',
        },
        'pompa-calore': {
            name: 'Heat Pump for Winter Space Heating',
            efficiencyTip:
                'Keep a steady indoor temperature around 19–20°C instead of switching on and off at maximum blast: inverter units run most efficiently at steady partial load.',
        },
        lavatrice: {
            name: 'Washing Machine (7–9 kg load)',
            efficiencyTip:
                'Washing at 30°C or 40°C uses up to two-thirds less energy than a 60°C cycle because roughly 90% of electricity goes to heating water. Run full Eco 40–60 loads.',
        },
        asciugatrice: {
            name: 'Heat-Pump Tumble Dryer',
            efficiencyTip:
                'Spin laundry in the washing machine at 1,000–1,200 rpm before drying so excess water is removed upfront, halving dryer running time.',
        },
        lavastoviglie: {
            name: 'Dishwasher (12–14 place settings)',
            efficiencyTip:
                'Always choose the Eco cycle: although it takes longer, heating water to lower temperatures (~50°C) saves 20–30% more energy than rapid or intensive programmes.',
        },
        frigorifero: {
            name: 'Fridge-Freezer Combo (Continuous 24/7 Operation)',
            efficiencyTip:
                'Set the fridge to +4°C and freezer to -18°C. Every extra degree colder increases electricity draw by 6–8%. Keep rear coils dust-free and defrost regularly.',
        },
        'scaldabagno-elettrico': {
            name: 'Traditional Electric Storage Water Heater (80-Litre Boiler)',
            efficiencyTip:
                'One of the highest power consumers in an Italian home. Cap the thermostat at 55°C and fit a simple mechanical or smart timer to heat water 2–3 hours before use.',
        },
        'forno-elettrico': {
            name: 'Fan-Assisted Electric Oven',
            efficiencyTip:
                'Avoid opening the oven door repeatedly during cooking (each opening loses up to 20°C of heat). Turn the oven off 5–10 minutes early to finish cooking on residual heat.',
        },
        'postazione-pc-tv': {
            name: 'Home Computer Desk / Smart TV & Monitors',
            efficiencyTip:
                'Switch off TVs, set-top boxes, consoles and chargers completely instead of leaving them on standby: hidden standby draw can add €30–50 a year per household.',
        },
    } as Record<string, { name: string; efficiencyTip: string }>,
}
