import { useState } from "react";

function Puzzles({ chosen, onClose, hostView }) {
  const [screen, setScreen] = useState("instruct");
  const Selected = chosen.component;
  const [msg, setMsg] = useState('');
  const [result, setResult] = useState(chosen.reward);
  function handleWin(detail, reward = chosen.reward){
    setMsg(detail);
    setResult(reward);
    setScreen('win');
  }
  function handleLose(detail, loss = chosen.loss){
    setMsg(detail);
    setResult(loss);
    setScreen('loss');
  }
  return (
    <div className="screen">
      <h2> {chosen.name} </h2>
      {screen === "instruct" && (
        <div className="keynote">
          <h3> Welcome </h3>
          <p> {chosen.instruct} </p>
          <button className="nextBtn" onClick={() => setScreen("pzl")}>
            ... Got it...
          </button>
        </div>
      )}

      {screen === "reminder" && (
        <div className="keynote">
          <h3> Reminder </h3>
          <p> {chosen.description} </p>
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

          <Selected onWin={handleWin} onLose={handleLose} hostView={hostView}/>
        </>
      )}

      {screen === 'win' && (
        <>
            <h3>{msg}</h3>
            <p>{chosen.winMsg}</p>
            <button className="nextBtn" onClick={() => onClose(result)}> Yay (+{result.effects} {result.stat}) </button>
        </>
      )}
      {screen === 'loss' && (
        <>
            <h3>{msg}</h3>
            <p>{chosen.lossMsg}</p>
            <button className="nextBtn" onClick={() => onClose(result)}> Boo ({result.effects} {result.stat}) </button>
        </>
      )}
    </div>
  );
}

export default Puzzles;
