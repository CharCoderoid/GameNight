import { useState } from "react";
import { fightTypes } from "../tileData";

function Battle({ player, chosen, onClose }) {
    const [screen, setScreen] = useState("start");
    const [bossHp, setBossHp] = useState(chosen.hp); 
    const [playerHp, setPlayerHp] = useState(player.hp); 
    const [result, setResult] = useState(chosen.reward);
    const fight = fightTypes[chosen.fightTypes];
    const Battle = fight.component;
    const conf = fightTypes[chosen.fightTypes].config[chosen.difficulty];
    const mins = fight.hasTimer ? Math.floor(conf / 60) : 0;
    const secs = fight.hasTimer ? String(conf % 60).padStart(2, '0') : 0;

    function handleHit(dmg) {
        const nextBossHP = Math.max(0, bossHp - dmg);
        setBossHp(nextBossHP); 
        if (nextBossHP === 0) setScreen("won")
    }

    function handleDamage(dmg){
        const nextPlayerHP = Math.max(0, playerHp - dmg);
        setPlayerHp(nextPlayerHP);
        if (nextPlayerHP === 0) setScreen('loss')
    }

  return (
    <div className="screen">
        {screen === 'start' && (
            <div className="keynote">
                <h3> You are fighting: {chosen.name} </h3>
                <p>Difficulty: {chosen.difficulty} </p>
                <p>Battle type: {fight.name} </p>
                <p>{fight.description}</p>
                <p>{fight.hasTimer ? `Timer: ${mins}:${secs}` : '' }</p>

                <button className="nextBtn" onClick={() => setScreen('fight')}> Enter Fight </button>
            </div>

        )}

        {screen === 'fight' && (
            <>
                <h3> Boss: {chosen.name} </h3>
                <h4> Your HP: {playerHp} | {chosen.name}'s HP: {bossHp} </h4>
                <Battle boss={chosen} config={conf} onHit={handleHit} damage={handleDamage}/>
            </>
        )}
        {screen === 'won' && (
            <>
                <h3> Woohoo! You successfully defeated {chosen.name} </h3>
                <p>As a reward, you get {result.effects} points for your work! Good job soldier! </p>
                <button onClick={()=> onClose({stat: result.stat, effects: result.effects, hp: playerHp})} className="nextBtn"> Yay! (+ {result.effects} pts)</button>
            </>
        )}

        {screen === 'loss' && (
            <>
                <h3> Ouch! It seems that you have been defeated by {chosen.name} </h3>
                <p> Better luck next time... </p>
                <button onClick={() => onClose({hp: 5})} className="nextBtn">Defeated... </button>
            </>
        )}
    </div>
  );
}

export default Battle;
