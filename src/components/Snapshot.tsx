
type snapshotProps ={
    name: string,
    icon: string,
    value: number
}

export default function Snapshot({name, icon, value}: snapshotProps ){
    return(
        <div aria-label={name}>
            <div>
                <p>{name}</p>
                <span>{icon}</span>
            </div>

            <p>
                {value}
            </p>
        </div>
    )
}