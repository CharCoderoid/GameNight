function Card({ player }) {
    return (
        <div className="card">
            <h1> Player Card </h1>
            <div className="info">
                <h2> {player.name} </h2>
                <p className="role"> {`${player.role} ${player.id}`} </p>
            </div>
            <div className="stats">
                <p className="coins"> 🪙: {player.coins}</p>
                <p className="hp"> ⚡: {player.hp}</p>
                <p className="points">✨ : {player.points}</p>
            </div>
            <div className="inventory"> 
                {player.inv.map((item, i) => (
                    <div key={`${item}-${i}`} className="items"></div>
                ))}
            </div>
        </div>
    )
}

export default Card