import MetricCard from "../components/MetricCard"
import {type InventoryItem } from "../data/data"


export default function OverviewPage({inventoryItems}: {inventoryItems: InventoryItem[]}){
    const dashboardMetrics = [
        {
            id: 1,
            label: "Total Products",
            icon: "cube-icon",
            value: inventoryItems.length,
        },
        {
            id: 2,
            label: "Total Revenue",
            icon: "wallet-icon",
            value: 185000,
        },
        {
            id: 3,
            label: "Gross Profit",
            icon: "upwards-trend-icon",
            value: 10000000,
        },
        {
            id: 4,
            label: "Low Stock Products",
            icon: "caution-icon",
            value: inventoryItems.filter(item => item.status === "Low Stock").length,
        },
    ]


    return (
        <>
            <section aria-label="Overview Snapshots">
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
        </>
    )
}