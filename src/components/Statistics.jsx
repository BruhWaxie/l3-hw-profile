export function Statistics({title, stats}) {
    return (
        <>
        <section className="statistics">
            {title && <h2 className="title">{title}</h2>}
            <ul className="stat-list">
                {stats.map(a => {
                    return <li className="item" key={a.id}>
                        <span className="label">{a.label} - </span>
                        <span className="percentage">{a.percentage}%</span>
                    </li>
                })}
            
            
            </ul>
        </section>
        </>
    );
}
