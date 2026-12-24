import { useState } from "react"

function Card({ player, onUse, onBack, isMe }) {
    const invDict = (player?.inv || []).reduce((acc, item) => {
        if (acc[item.id]) acc[item.id].count += 1;
        else acc[item.id] = {...item, count: 1};
        return acc;
    }, {}); 

    const groupInv = Object.values(invDict); 
    const [invItem, setInvItem] = useState(null); 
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
                {groupInv.map((item, i) => (
                    <div key={`${item}-${i}`} className="items" onClick={() => setInvItem(item)}>{item.name}  (x{item.count})</div>
                ))}
            </div>
            {invItem && (
                <div className="popup-container">
                    <div className="popup-window">
                        <div className="popup-header">
                            <button className="tileBtn closeBtn" onClick={() => setInvItem(null)}>X</button>
                            <h2>{invItem.name}</h2>
                            <h3 className="count">x{invItem.count}</h3>
                        </div>
                        <p>{`${invItem.description} (+${invItem.effects} ${invItem.stat})`}</p>
                        {isMe && (
                            <button onClick={() => {onUse(invItem); setInvItem(null)}} className="tileBtn"> Use Item </button>
                        )}
                    </div>
                </div>
            )}

        </div>
    )
}

export default Card