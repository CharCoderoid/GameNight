import { useState } from "react";
import { items, puzzles, battleBoss } from "../tileData";
import Puzzles from "./puzzles";
import Battle from "./battle";

function DynamicPopup({ tileType, onClose, player, handleBuy, hostView}) {
  const [selectedItem, setSelectedItem] = useState(null); 
  const shopItems = Object.entries(items).filter(([key, item]) => item.shop).map(([key,item]) => ({id: key, ...item })); 
  const canAfford = player.coins >= selectedItem?.cost;
  const [choice] = useState(() => rollChoice())
  function rollChoice(){
    if (tileType === 'chest'){
      const chestItems = Object.entries(items).filter(([key, item]) => item.chest).map(([key,item]) => ({ id: key, ...item })); 
      const chestIndex = Math.floor(Math.random() * chestItems.length);
      const chestChose = chestItems[chestIndex]; 
      return {label: `You found ${chestChose.name}! (+ ${chestChose.effects} ${chestChose.stat})`, stat: chestChose.stat, effects: chestChose.effects}; 
    }

    else if (tileType === 'puzzle') {
      const puzzleList = Object.values(puzzles); 
      const randInd = Math.floor(Math.random() * puzzleList.length);
      return puzzleList[randInd];
    }

    else if (tileType === 'battle') {
      const bossList = Object.values(battleBoss); 
      const randInt = Math.floor(Math.random()*bossList.length);
      return bossList[4]; 
    }
  }

  return (
    <>
      {tileType === 'shop' && (
        <>
        <p>{`Your balance: $${player.coins}`}</p>
         {!selectedItem ? (
          <>
           <div className="shopGrid" style={{
             gridTemplateColumns: `repeat(${Math.ceil(shopItems.length / 2)}, 1fr)`
            }}>
            {shopItems.map((item) => {
              return (
                <div key={item.id} className="itemDisplay" onClick={()=> setSelectedItem(item)}>
                  <p>{item.name}</p>
                  <p>{`$${item.cost}`}</p>
                </div>
               )
            })}
          </div>
            <button onClick={onClose} className="tileBtn">Exit</button>
        </>
         ) : (
           <div className="itemView">
            <div className="itemText">
              <h3>{selectedItem.name}</h3>
              <p>{selectedItem.description}</p>
              <p>{`+${selectedItem.effects} ${selectedItem.stat}`}</p>
              <p>{`Cost: $${selectedItem.cost}`}</p>
            </div>
            <div className="itemBtn">
              <button className="tileBtn" onClick={()=> {handleBuy(selectedItem, "use"); setSelectedItem(null)}} disabled={!canAfford}>Buy and Use Now </button>
              <button className="tileBtn" onClick={()=> setSelectedItem(null)}>Back to shop</button>
              <button className="tileBtn" onClick={()=> {handleBuy(selectedItem, "save"); setSelectedItem(null); }} disabled={!canAfford}>Buy and Add to Inventory</button>
            </div>
          </div>
         )}
        </>
      )}

      {tileType === 'chest' && (
        <>
          <p> {choice.label} </p>
          <button onClick={()=>onClose(choice)} className="tileBtn"> Claim </button>
        </>
      )}

      {tileType === 'puzzle' && (
        <Puzzles  chosen={choice} onClose={onClose} hostView={hostView}/>
      )}

      {tileType === 'battle' && (
        <>
          <Battle player={player} chosen={choice} onClose={onClose} hostView={hostView}/>
        </>
      )}
    </>
  )
}
function PopupPage({ tile, player, onClose, handleBuy, hostView }) {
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
          <>
            <h3> {tile.description} </h3>
            <button className="tileBtn" onClick={() => setStep(2)}>
              {" "}
              Proceed{" "}
            </button>
          </>
        )}
        {step === 2 && (
          <>
            <DynamicPopup tileType={tile.type} player={player} onClose={onClose}handleBuy={handleBuy} hostView={hostView}/>
          </>
        )}
      </div>
    </div>
  );
}
export default PopupPage;
