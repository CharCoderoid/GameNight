function Card({ player, onBack, isMe }) {
    return (
        <div className="card">
            <div className="cardTop">
                <h1 className="cardHead"> Player Card </h1>
                {!isMe && <button className="actionBtn backBtn" onClick={onBack}> Back to Scoreboard </button>}
            </div>

            <div className="info">
                <h2> {player.name} </h2>
                <p className="role"> {`Player ${player.id}`} </p>
            </div>
            <div className="stats">
                <p className="coins"> 🪙: {player.coins}</p>
                <p className="hp"> ⚡: {player.hp}</p>
                <p className="points">✨ : {player.points}</p>
            </div>
            <div className="inventory"> 
                {player.inv?.map((item, i) => (
                    <div key={`${item}-${i}`} className="items"></div>
                ))}
            </div>
        </div>
    )
}

export default Card