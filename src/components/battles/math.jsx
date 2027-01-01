import { useState } from "react";
import { fightTypes } from "../../tileData";

function genEquation(config) {
    const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min; 

    const pickOp = (op) => op[Math.floor(Math.random() * op.length)]; 
    
    const operation = pickOp(config.operators); 

    let a = randInt(config.min, config.max);
    let b = randInt(config.min, config.max);
    if (operation === '+') return {q: `${a} + ${b}`, ans: a + b};
    if (operation === '-'){
        if (a < b) [a,b] = [b,a]; 
        return {q: `${a} - ${b}`, ans: a - b};
    }
    
    return {q: `${a} * ${b}`, ans: a * b};
}

function MathBattle({boss, config, onHit, damage}) {
    const [equation, setEquation] = useState(() => genEquation(config)); 
    const [guess, setGuess] = useState('');
    const [feedback, setFeedback] = useState('');
    function handleSubmit(e) {
        e.preventDefault(); 
        if (guess.trim() === '') return; 
        if (Number(guess) === equation.ans){ 
            onHit(boss.hit);
            setFeedback(`Hit! -${boss.hit} hp`);
        } else {
            const dmg = Math.abs(equation.ans - Number(guess))
            damage(dmg); 
            setFeedback(`Ouch! -${dmg} hp`);
        }

        setGuess('');
        setEquation(genEquation(config));
    }
    return (
        <>
            <p>{equation.q}</p>
            <p>{feedback}</p>
            <form onSubmit={handleSubmit} className="inputType">
                <input type="number" value={guess} onChange={(e) => setGuess(e.target.value)} autoFocus placeholder="answer..." className="math"/>
                <button type="submit" className="nextBtn"> Strike! </button>
            </form>
        </>
    )
}

export default MathBattle;