import { useState } from "react";

function Clues() {
    const [clue, setClue] = useState(0);
    const next = (clue + 1) % 3
    return(
        <div className="clueScreen">
            <h3>Clue #{clue + 1}</h3>
            {clue === 0 && (
                <p>On right button is not always the correct button </p>
            )}

            {clue === 1 && (
                <p>2nd place is the worst place to be</p>
            )}

            {clue === 2 && (
                <p>Pink is my favorite color but I am not the worst</p>
            )}

            <button className="nextBtn" onClick={() => setClue(next)}>Next Clue</button>
        </div>
    )
}
function ButtonsPzl({onClose}) {
    const [screen, setScreen] = useState("instruct"); 

    return(
            <div className="screen">
                <h2>Press The Button</h2>
                {screen === "instruct" && (
                    <div className="keynote">
                        <h3> Welcome to the lab </h3>
                        <p> It seems you've entered an empty lab with buttons and a notepad. Fortunately the notepad has clues for which button is correct but unfortunately they are written in clues to make it harder to figure out. But I'm sure you can figure it out. Oh... but make sure you are sure which button it is because if you press the wrong button, you will face serious consequences... OKAY GOOD LUCK</p>
                        <button className="nextBtn" onClick={() => setScreen("pzl")}> ... Got it... </button>
                    </div>
                )}

                {screen === "reminder" && (
                    <div className="keynote">
                        <h3>Reminder</h3>
                        <ol>
                            <li>Three button, one correct answer </li>
                            <li>Read the clues to figure out which button to press</li>
                            <li>Once you pick there is no going back and the wrong buttons will have serious consequences</li>
                        </ol>

                        <button className="nextBtn" onClick={() => setScreen("pzl")}> Okay </button>
                    </div>
                )}
                {screen==="pzl" && (
                    <>
                        <button className="smallBtn" onClick={()=>setScreen("reminder")} title="Press me if you need a reminder"> ? </button>
                        <p className="warning"> Beware: Potential Danger Zone </p>
                        <div className="btn-container">
                                <button className="puzzleBtn" onClick={() => setScreen("correct")}> </button>
                                <button className="puzzleBtn" onClick={() => setScreen("doom")}> </button>
                                <button className="puzzleBtn" onClick={() => setScreen("poison")}> </button>
                        </div>
                        <button className="toClue" onClick={() => setScreen("clue")}>
                            <div className="note"></div>
                        </button>

                    </>
                )}
                {screen === "clue" && (
                    <div className="clue">
                        <button onClick={() => setScreen("pzl")} className="smallBtn">x</button>
                        <Clues/>
                    </div>
                )}

                {screen === "correct" && (
                    <div className="keynote">
                        <h3> Yay </h3>
                        <p> You found the correct button to pass! +5 pts for you </p>
                        <button onClick={() => onClose({stat: 'points', effects: 5})} className="nextBtn"> Yay </button>
                    </div>
                )}

                {screen === "doom" && (
                    <div className="keynote">
                        <h3> Doom Button </h3>
                        <p> Uh oh! That button led you to be doomed! -7 hp </p>
                        <button onClick={() => onClose({stat: 'hp', effects: -7})} className="nextBtn"> Uh oh </button>
                    </div>
                )}

                {screen === "poison" && (
                    <div className="keynote">
                        <h3> Poison Reactor Button </h3>
                        <p> Bleugh! That was a poison reactor button, not the best choice... -3 hp </p>
                        <button onClick={() => onClose({stat: 'hp', effects: -3})} className="nextBtn"> Ew </button>
                    </div>
                )}


            </div>
    )
}

export default ButtonsPzl;