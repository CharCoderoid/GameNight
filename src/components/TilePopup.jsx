import { useState } from "react";
import { items } from "../tileData";
function DynamicPopup({ tileType, onClose }) {
  const [reward] = useState(() => rollReward())
  function rollReward(){
    if (tileType === 'chest'){
      const chestItems = Object.entries(items).filter(([key, item]) => item.chest).map(([key,item]) => ({ id: key, ...item })); 
      const chestIndex = Math.floor(Math.random() * chestItems.length);
      const chestChose = chestItems[chestIndex]; 
      return {label: `You found ${chestChose.name}! (+ ${chestChose.effects} ${chestChose.stat})`, stat: chestChose.stat, effects: chestChose.effects}; 
    }
    
  }
  return (
    <>
      {tileType === 'chest' && (
        <>
          <p> {reward.label} </p>
          <button onClick={()=>onClose(reward)} className="tileBtn"> Claim </button>
        </>
      )}
    </>
  )
}
function PopupPage({ tile, player, onClose }) {
  const [step, setStep] = useState(1);
  return (
    <div className="popup-container">
      <div
        className="popup-window"
        style={{
          backgroundColor: tile.color,
        }}
      >
        <div className="popup-header">
          <h2>
            {step === 1 ? `${player.name} landed on ${tile.title}` : tile.title}
          </h2>
        </div>
        {step === 1 && (
          <button className="tileBtn" onClick={() => setStep(2)}>
            {" "}
            Proceed{" "}
          </button>
        )}
        {step === 2 && (
          <>
            <p> {tile.description} </p>
            <DynamicPopup tileType={tile.type} onClose={onClose} />
          </>
        )}
      </div>
    </div>
  );
}
export default PopupPage;
