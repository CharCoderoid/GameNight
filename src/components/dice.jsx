import { useState, useEffect } from "react";

function Di(props) {
  return <div className={`die face${props.draw}`}> {props.draw} </div>;
}

function RollDice(props) {
  const [draw, setDraw] = useState(1);
  let counter = 0;

  useEffect(() => {
    if (props.rollCount === 0) return;
    const interval = setInterval(() => {
      counter += 1;
      const newVal = Math.round(Math.random() * 5 + 1);
      if (counter >= 15) {
        clearInterval(interval);
        if (props.onceRolled) props.onceRolled(newVal);
      }

      setDraw(newVal);
    }, 100);

    return () => clearInterval(interval);
  }, [props.rollCount]);

  return <Di draw={draw} />;
}

function Dice({ atStartSpun, player, setPlayers, next, view }) {
  const [rollCount, setRollCount] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [hasRolled, setHasRolled] = useState(false);

  useEffect(() => {
    if (!view || !hasRolled) return;
    const timer = setTimeout(next, 1200);
    return () => clearTimeout(timer);
  }, [hasRolled, next]);

  function handleOnceRolled(rollVal) {
    setPlayers((prevPlayers) =>
      prevPlayers.map((p) =>
        p.id === player.id ? { ...p, moves: p.moves + rollVal } : p,
      ),
    );
    setHasRolled(true);
  }

  return (
    <div className="dice-page">
      <h1>Dice</h1>
      <h2>{atStartSpun ? `` : `${player.name}'s Roll`}</h2>
      <RollDice rollCount={rollCount} onceRolled={handleOnceRolled} />
      <button
        onClick={() => {
          setRollCount((c) => c + 1);
          setIsRolling(true);
        }}
        className="actionBtn"
        disabled={isRolling || atStartSpun}
      >
        Roll
      </button>
    </div>
  );
}

export default Dice;
