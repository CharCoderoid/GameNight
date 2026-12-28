import { useState } from "react";

function BasketPzl({ onClose }) {
  const [screen, setScreen] = useState("instruct");
  const [items, setItems] = useState([]);
  const [curr, setCurr] = useState("");
  const [stage, setStage] = useState("items");
  const ruleList = [
    { id: 1, target: "c", targetPhrase: "Has to include the letter c" },
    { id: 2, target: "oo", targetPhrase: "Has to include double o" },
    { id: 3, target: "e", targetPhrase: "Has to include the letter e" },
    { id: 4, target: "ice", targetPhrase: "Has to end in ice" },
  ];
  const ind = Math.floor(Math.random()*ruleList.length);
  const [chosenInd, setChosenInd] = useState(ind);
  const chosen = ruleList[chosenInd];
  const target = chosen.target;
  const targetPhrase = chosen.targetPhrase;
  function handleSubmit(e) {
    e.preventDefault();
    if (stage === "items") {
      if (curr.trim().length === 0) return;
      setItems((prev) => [...prev, curr]);
      setCurr("");
      if (items.length >= 9) {
        setStage("rule");
        return;
      }
    } else if (stage === "rule") {
      setStage("answer");
      setScreen(curr.toLowerCase() === targetPhrase.toLowerCase() ? "won" : "loss");
    }
  }
  return (
    <div className="screen">
      <h2>The Special Basket</h2>
      {screen === "instruct" && (
        <div className="keynote">
          <h3>Ooh, look!</h3>
          <p>
            {" "}
            There seems to be a basket on this tile, owned by a mysterious
            being. It seems that not just anything can go in this basket since
            they seem to be specific about what goes in it. (eg. only things
            with the letter g, has to have double vowels etc) You have 10
            attempts to see if something goes in the basket (marked green) or
            out (marked red), then one try to guess the rule. Guess right and
            win a prize but guess wrong and suffer the consequences. GOOD LUCK.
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
            <li>
              {" "}
              Try 10 items to see what goes in or out the basket. The size of
              the object does not matter and can be something like a
              building{" "}
            </li>
            <li>Green = in the basket, red = not in the basket</li>
            <li>After 10 attempts, you have to try to figure out the rule</li>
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

          <p>{stage === "items" ? "Try items" : "Guess the rule"}</p>
          <form onSubmit={handleSubmit} className="lockGuess">
            {stage === "items" && (
              <>
                <input
                  type="text"
                  value={curr}
                  onChange={(e) => setCurr(e.target.value.replace(/\s/g, ""))}
                  placeholder="type a word..."
                  disabled={stage !== "items"}
                />
                <button
                  type="submit"
                  className="nextBtn"
                  disabled={stage !== "items"}
                >
                  {" "}
                  Submit{" "}
                </button>
              </>
            )}
            {stage === "rule" && (
              <>
                <input
                  type="text"
                  value={curr}
                  onChange={(e) => setCurr(e.target.value)}
                  placeholder="type the rule..."
                />
                <button
                  type="submit"
                  className="nextBtn"
                  disabled={stage !== "rule"}
                >
                  {" "}
                  Submit{" "}
                </button>
              </>
            )}
          </form>

          <p> Attempt: {items.length} / 10 </p>
          <div className="itemGuess">
            {items.map((i, itemInd) => {
              const inBasket = i.toLowerCase().includes(target);
              const mark = inBasket ? "in" : "out";
              return (
                <span key={itemInd} className={`item item-${mark}`}>
                  {i}
                </span>
              );
            })}
          </div>
        </>
      )}
      {screen === "won" && (
        <div className="keynote">
          <h3>Correct!</h3>
          <h4>The rule: {targetPhrase} </h4>
          <p>
            You successfully guessed the rule! As a reward, the being has healed
            you and given you 10hp! Wow what a magical basket{" "}
          </p>
          <button
            className="nextBtn"
            onClick={() => onClose({ stat: "hp", effects: 10 })}
          >
            Yippee
          </button>
        </div>
      )}
      {screen === "loss" && (
        <div className="keynote">
          <h3>Uh oh...</h3>
          <h4>The rule: {targetPhrase} </h4>
          <p>
            ..You incorrectly guessed the rule. As a punishment, you must give
            up 10 coins...{" "}
          </p>
          <button
            className="nextBtn"
            onClick={() => onClose({ stat: "coins", effects: -10 })}
          >
            Uh oh, pay 10 coins
          </button>
        </div>
      )}
    </div>
  );
}

export default BasketPzl;
