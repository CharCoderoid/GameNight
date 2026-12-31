import { useState } from "react";


function genDots(guessStr, targetStr) {
    const result = Array(5).fill('gray'); 
    const targetChar = targetStr.split('');
    
    //Gets the greens
    for (let i = 0; i < 5; i++){
        if (guessStr[i] === targetChar[i]){
            result[i] = 'green';
            targetChar[i] = null; 
        };
    }

    //Gets the yellow 
    for (let j = 0; j < 5; j++ ){
        if (result[j] !== 'green'){
            const matchInd = targetChar.indexOf(guessStr[j]);
            if (matchInd !== -1){
                result[j] = 'yellow'; 
                targetChar[matchInd] = null;
            }
        }
    }

    return result; 
}
function LockPzl({ onWin, onLose, hostView }) {
  const [guess, setGuess] = useState([]);
  const [currGuess, setCurrGuess] = useState('');
  const [target] = useState(() => Array.from({length: 5}, () => Math.floor(Math.random() * 6) + 1).join(''));
  function handleSubmit(e){
    e.preventDefault();
    if (currGuess.length !== 5) return; 
    setGuess((prev) => [...prev, currGuess]); 
    setCurrGuess('');
    if (currGuess === target) onWin(`Correct! You got the code: ${target}!`);
    else if (guess.length + 1 >= 6) onLose(`Uh oh... The code was ${target}`);
  }
  return (
        <>
        <p> {hostView ? `Answer: ${target}` : ''} </p>
          <form onSubmit={handleSubmit} className="inputType">
            <input type="text" value={currGuess} onChange={(e) => setCurrGuess(e.target.value.replace(/[^1-6]/g, '').slice(0,5))} />
            <button type="submit" className="nextBtn"> Submit </button>
          </form>
            <p> Attempt: {guess.length} / 6 </p>
          <div className="guesses">
            {guess.map((g, rowInd) => {
                const colors = genDots(g, target);
                return (
                <div key={rowInd} className="digits">
                    <div key={rowInd} className="guessRow">
                        {g.split('').map((dig, digInd) => (
                            <span key={digInd} className={`digBox dig-${colors[digInd]}`}>{dig}</span>
                        ))}
                    </div>
                </div>
                )
            })}
          </div>
        </>
      )
}

export default LockPzl;
