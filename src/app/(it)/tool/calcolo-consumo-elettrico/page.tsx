import type { Metadata } from 'next'
import { ElectricityCalculatorPageView } from '@/components/pages/ToolsViews'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Calcolo consumo elettrico kWh e costi in bolletta',
    description: 'Calcola quanto consumano in euro e kWh condizionatore, lavatrice, scaldabagno e forno in base alle ore di utilizzo e al costo dell’energia elettrica.',
    path: '/tool/calcolo-consumo-elettrico/',
})

export default function CalcoloConsumoElettricoPage() {
    return <ElectricityCalculatorPageView locale="it" />
}
