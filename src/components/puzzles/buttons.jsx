import { useState } from "react";

function Clues({ clues }) {
  const [clue, setClue] = useState(0);
  const next = (clue + 1) % clues.length;

  return (
    <div className="clueScreen">
      <h3>Clue #{clue + 1}</h3>
      <p>{clues[clue]}</p>
      <button className="nextBtn" onClick={() => setClue(next)}>
        Next Clue
      </button>
    </div>
  );
}

function ButtonsPzl({ onWin, onLose, hostView }) {
  const [screen, setScreen] = useState("pzl");
  const clueSet = [
    {
      clues: [
        "The right button is not always the correct button",
        "2nd place is the worst place to be",
        "Pink is my favorite color but I am not the worst",
      ],
      ans: 1,
    },
    {
      clues: [
        "second place is The first loser",
        "Winners often have too much ego",
        "maybe the real lOser is third",
      ],
      ans: 2,
    },
    {
      clues: [
        "Right is both a word to confirm something is correct or a direction",
        "Cars often stop at the intersection but I let them go",
        "The grass is always greener on the other side",
      ],
      ans: 3,
    },
  ];
  const [chosen] = useState(
    () => clueSet[Math.floor(Math.random() * clueSet.length)],
  );

  function handleChoice(button) {
    if (button === chosen.ans) {
      onWin("You found the correct button!");
    } else if (Math.random() < 0.5) {
      onLose("Doom button!", { stat: "hp", effects: -7 });
    } else {
      onLose("Poison reactor button!", { stat: "hp", effects: -3 });
    }
  }

  return (
    <>
      {screen === "pzl" && (
        <>
          <p> {hostView ? `Answer: Button #${chosen.ans}` : ''} </p>
          <p className="warning">Beware: Potential Danger Zone</p>
          <div className="btn-container">
            {[1, 2, 3].map((button) => (
              <button
                key={button}
                className="puzzleBtn"
                onClick={() => handleChoice(button)}
              />
            ))}
          </div>
          <button className="toClue" onClick={() => setScreen("clue")}>
            <div className="note"></div>
          </button>
        </>
      )}
      {screen === "clue" && (
        <div className="clue">
          <button
            onClick={() => setScreen("pzl")}
            className="smallBtn"
            aria-label="Close clues"
          >
            x
          </button>
          <Clues clues={chosen.clues} />
        </div>
      )}
    </>
  );
}

export default ButtonsPzl;
