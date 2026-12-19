import { metricGlyphs } from "../data/data"
import type { MetricCardProps } from "../types/types"

export default function MetricCard({ label, icon, value }: MetricCardProps) {
    return (
        <div className="metric-card" aria-label={label}>
            <div className="metric-heading">
                <p>{label}</p>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d={metricGlyphs[icon] ?? metricGlyphs["cube-icon"]} />
                </svg>
            </div>

            <p className="metric-value">
                {value.toLocaleString()}
            </p>
        </div>
    )
}
