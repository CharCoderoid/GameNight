import { useState } from "react";
import Card from './playercard'; 


function Scoreboard({players, selectPlayer}) {
    
    const storedPlayers = [...players].sort((a,b) => b.points - a.points); 
    return (
        <>
        <h1>Scoreboard</h1>
        <table className="scoreboard"> 
            <thead>
                <tr>
                    <th>Place</th>
                    <th>Player</th>
                    <th>Score</th>
                </tr>
            </thead>

            <tbody>
                {storedPlayers.map((p, i) => (
                    <tr key={p.id} onClick={()=> selectPlayer(p)}>
                        <td>{i+1}</td>
                        <td>{`${p.symbol} - ${p.name}`}</td>
                        <td>{p.points}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        </>
    )
}

export default Scoreboard