import MetricCard from "../components/MetricCard"
import { overviewMetrics } from "../data/data"
import type { OverviewPageProps } from "../types/types"
import { calculateSalesTotals } from "../utils/sales"
import InventoryPreview from "../components/InventoryPreview"
import RecentSalesPreview from "../components/RecentSalesPreview"

export default function OverviewPage({inventoryItems, sales}: OverviewPageProps){
    const salesTotals = calculateSalesTotals(sales)
    const dashboardMetrics = overviewMetrics.map((metric) => {
        if (metric.id === 1) return { ...metric, value: inventoryItems.length }
        if (metric.id === 2) return {...metric, value: salesTotals.revenue}
        if (metric.id === 3) return {...metric, value: salesTotals.grossProfit}
        if (metric.id === 4) {
            return { ...metric, value: inventoryItems.filter(item => item.status === "Low Stock").length }
        }
        return metric
    })

    return (
        <>
            <header className="page-heading overview-heading">
                <div>
                    <span className="eyebrow">StockRoom / 002</span>
                    <h1>Overview</h1>
                <p>A snapshot of inventory and sales.</p></div>
            </header>
            <section className="metric-grid" aria-label="Overview snapshots">
                {dashboardMetrics.map(
                metric => (
                    <MetricCard 
                    key={metric.id} 
                    label = {metric.label} 
                    icon = {metric.icon} 
                    value = {metric.value}
                    />
                )
                )}
            </section>
            <section className="overview-preview-grid" aria-label="Inventory and sales previews">
                <InventoryPreview inventoryItems={inventoryItems} />
                <RecentSalesPreview sales={sales} />
            </section>
        </>
    )
}