
type MetricCardProps ={
    label: string,
    icon: string,
    value: number
}

export default function MetricCard({label, icon, value}: MetricCardProps ){
    return(
        <div aria-label={label}>
            <div>
                <p>{label}</p>
                <span>{icon}</span>
            </div>

            <p>
                {value}
            </p>
        </div>
    )
}