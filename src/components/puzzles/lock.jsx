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
function LockPzl({ onClose }) {
  const [screen, setScreen] = useState("instruct");
  const [guess, setGuess] = useState([]);
  const [currGuess, setCurrGuess] = useState('');
  const [target] = useState(() => Array.from({length: 5}, () => Math.floor(Math.random() * 6) + 1).join(''));
  function handleSubmit(e){
    e.preventDefault();
    if (currGuess.length !== 5) return; 
    setGuess((prev) => [...prev, currGuess]); 
    setCurrGuess('');
    if (currGuess === target) setScreen('won');
    else if (guess.length + 1 >= 6) setScreen('loss');
  }
  return (
    <div className="screen">
      <h2>Locked Out</h2>
      {screen === "instruct" && (
        <div className="keynote">
          <h3>Uh oh </h3>
          <p>
            {" "}
            It seems that this tile is locked by a number combo that is 5 numbers long with the digits going from 1-6 That means there are over 1,000 possibilities. There even might be repeats. You will be here all day! But luckily I have a tool to help you figure it out. It is basically like wordle where the gray means the number is not in the combination, yellow means it is but wrong spot, and green means it is the correct number in the right spot.  You get 6 attempts. Good luck 
          </p>
          <button className="nextBtn" onClick={() => setScreen("pzl")}>
            {" "}
            ... Got it...{" "}
          </button>
        </div>
      )}

      {screen === "reminder" && (
        <div className="keynote">
          <h3>Reminder</h3>
          <ol>
            <li>5 number combo from 1-6 </li>
            <li>Wordle style: Gray means incorrect number, yellow means correct number wrong spot, and green means correct number in the right spot </li>
            <li>
             6 attempts to get the combo
            </li>
            <li>
             There may be repeats of the same digits
            </li>
          </ol>

          <button className="nextBtn" onClick={() => setScreen("pzl")}>
            Okay
          </button>
        </div>
      )}
      {screen === "pzl" && (
        <>
          <button
            className="smallBtn"
            onClick={() => setScreen("reminder")}
            title="Press me if you need a reminder"
          >
            ?
          </button> 
          <form onSubmit={handleSubmit} className="lockGuess">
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
      )}
      {screen === "won" && (
        <div className="keynote">
            <h3>Unlocked</h3>
            <h4>The code: {target} </h4>
            <p>You successfully cracked the code! Looks like under the tile was 5 points. The hard work was worth it! </p>
            <button className="nextBtn" onClick={() => onClose({stat: 'points', effects: 5})}>Yippee</button>
        </div>
      )}
      {screen === 'loss' && (
        <div className="keynote">
            <h3>Uh oh. Locked out</h3>
            <h4>The code: {target} </h4>
            <p>Oops it seems you have used up all your attempts to unlock the lock that you got locked out. In order to move on, you must pay 5 coins. </p>
            <button className="nextBtn" onClick={() => onClose({stat: 'coins', effects: -5})}>Uh oh, pay 5 coins</button>
        </div>
      )}
    </div>
  );
}

export default LockPzl;
