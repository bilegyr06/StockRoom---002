
type MetricCardProps ={
    label: string,
    icon: string,
    value: number
}

const glyphs: Record<string, string> = {
    "cube-icon": "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
    "wallet-icon": "M20 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-2M3 8h17v8h-6v-5h6M16 13.5h.01",
    "upwards-trend-icon": "m3 17 6-6 4 4 8-8m-6 0h6v6",
    "caution-icon": "M12 8v5m0 3h.01M10.4 4.9 3.3 18a1 1 0 0 0 .9 1.5h15.6a1 1 0 0 0 .9-1.5L13.6 4.9a1.8 1.8 0 0 0-3.2 0z",
}

export default function MetricCard({label, icon, value}: MetricCardProps ){
    return(
        <div className="metric-card" aria-label={label}>
            <div className="metric-heading">
                <p>{label}</p>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d={glyphs[icon] ?? glyphs["cube-icon"]} />
                </svg>
            </div>

            <p className="metric-value">
                {value.toLocaleString()}
            </p>
        </div>
    )
}