import { useState } from "react";

function genEquation(difficulty) {
    const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min; 

    const pickOp = (op) => op[Math.floor(Math.random() * op.length)]; 

    const config = {
        easy : {operators: ['+', '-'], min: 1, max: 10},
        medium : {operators: ['+', '-', '*'], min: 1, max: 50},
        hard : {operators: ['+', '-', '*'], min: 10, max: 100},
    }

    const chosen = config[difficulty]; 
    const operation = pickOp(chosen.operators); 

    let a = randInt(chosen.min, chosen.max);
    let b = randInt(chosen.min, chosen.max);
    if (operation === '+') return {q: `${a} + ${b}`, ans: a + b};
    if (operation === '-'){
        if (a < b) [a,b] = [b,a]; 
        return {q: `${a} - ${b}`, ans: a - b};
    }
    
    return {q: `${a} * ${b}`, ans: a * b};
}

function MathBattle({boss, onHit, damage}) {
    const [equation, setEquation] = useState(() => genEquation(boss.difficulty)); 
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
        setEquation(genEquation(boss.difficulty));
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