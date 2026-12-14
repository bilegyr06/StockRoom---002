import { dashboardMetrics } from "../data/data"
import MetricCard from "../components/MetricCard"

export default function OverviewPage() {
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