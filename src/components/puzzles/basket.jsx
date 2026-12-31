import { useState } from "react";

function BasketPzl({ onWin, onLose, hostView }) {
  const [items, setItems] = useState([]);
  const [curr, setCurr] = useState("");
  const [stage, setStage] = useState("items");
  const ruleList = [
    { target: "c", targetPhrase: "Has to include the letter c" },
    { target: "oo", targetPhrase: "Has to include double o" },
    { target: "e", targetPhrase: "Has to include the letter e" },
    { target: "ice", targetPhrase: "Has to end in ice" },
  ];
  const [chosen] = useState(
    () => ruleList[Math.floor(Math.random() * ruleList.length)],
  );

  function handleSubmit(e) {
    e.preventDefault();
    if (stage === "items") {
      const item = curr.trim();
      if (!item) return;
      setItems((prev) => [...prev, item]);
      setCurr("");
      if (items.length >= 9) setStage("rule");
      return;
    }

    if (curr.trim().toLowerCase() === chosen.targetPhrase.toLowerCase()) {
      onWin("Correct! You figured out the basket's rule.");
    } else {
      onLose("Incorrect rule.");
    }
  }

  return (
    <>
      <p>{stage === "items" ? "Try items" : "Guess the rule"}</p>
      <p> {hostView ? `answer: ${chosen.targetPhrase}`  : ''} </p>
      <form onSubmit={handleSubmit} className="inputType">
        <input
          type="text"
          value={curr}
          onChange={(e) =>
            setCurr(
              stage === "items"
                ? e.target.value.replace(/\s/g, "")
                : e.target.value,
            )
          }
          placeholder={stage === "items" ? "type a word..." : "type the rule..."}
        />
        <button type="submit" className="nextBtn">
          Submit
        </button>
      </form>

      <p>Attempt: {items.length} / 10</p>
      <div className="itemGuess">
        {items.map((item, index) => {
          const inBasket = item.toLowerCase().includes(chosen.target);
          const mark = inBasket ? "in" : "out";
          return (
            <span key={index} className={`item item-${mark}`}>
              {item}
            </span>
          );
        })}
      </div>
    </>
  );
}

export default BasketPzl;
