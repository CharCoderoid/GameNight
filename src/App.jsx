import { useState } from "react";
import "./App.css";
import "./components.css";
import "./puzzles.css";
import Board from "./components/board";
import Card from "./components/playercard";
import Scoreboard from "./components/scoreboard";
import Wheel from "./components/wheel";
import Dice from "./components/dice";
import PopupPage from "./components/TilePopup";
import { tileItems, generateBoard } from "./tileData";
function App() {
  const [page, setPage] = useState("board");
  const [currPage, setCurrPage] = useState("wheel"); //Current game view page
  const dummy = {
      id: 'host-dummy',
      role: "Host",
      name: "Host Dummy",
      symbol: "👁️",
      points: 0,
      coins: 100,
      hp: 100,
      row: 2,
      col: 2,
      inv: [],
      moves: 0,
    }
  const [players, setPlayers] = useState([
    {
      id: 1,
      playing: true,
      role: "Host",
      name: "Kelly",
      symbol: "🐶",
      points: 0,
      coins: 10,
      hp: 100,
      row: 2,
      col: 2,
      inv: [],
      moves: 0,
    },

    {
      id: 2,
      playing: true,
      role: "Player",
      name: "Alice",
      symbol: "🐼",
      points: 0,
      coins: 10,
      hp: 100,
      row: 2,
      col: 2,
      inv: [],
      moves: 0,
    },
    {
      id: 3,
      playing: true,
      role: "Player",
      name: "Bob",
      symbol: "🐈",
      points: 0,
      coins: 10,
      hp: 100,
      row: 2,
      col: 2,
      inv: [],
      moves: 0,
    },
  ]);

  const [boardGrid, setBoard] = useState(() => generateBoard(tileItems, 5, 5));
  const [turnIndex, setTurnIndex] = useState(-1);
  const [gameView, setGameView] = useState(false);
  const [start, setStart] = useState(true);

  const myPlayer = players[0]; //The player logged in
  const [selectedPlayer, setSelected] = useState(myPlayer);
  const [popup, setPopup] = useState(null);
  const [hostView, setHostView] = useState(false);
  const [preview, setPreview] = useState(false);

  const inPlay = players.filter((p) => p.playing === true);
  const currPlayer = (turnIndex !== -1 && !hostView) ? inPlay[turnIndex] : dummy;
  const inspectedPlayer =
    players.find((p) => p.id === selectedPlayer.id) || players;

  function manualNav(page) {
    setGameView(false);
    setPage(page);
  }

  function handleFirstSpin(winnerName) {
    const winnerIndex = inPlay.findIndex((p) => p.name === winnerName);
    if (winnerIndex !== -1) setTurnIndex(winnerIndex);
    setTimeout(() => {
      setStart(false);
      setCurrPage("dice");
      if (gameView) setPage("dice");
    });
  }

  function handleUseItem(item) {
    if (hostView) return;
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === myPlayer.id
          ? {
              ...p,
              [item.stat]: (p[item.stat] || 0) + item.effects,
              inv: p.inv.filter(
                (invItem) => invItem.instanceId !== item.instanceId,
              ),
            }
          : p,
      ),
    );
  }

  function handleMove(row, column) {
    setPlayers((prevPlayers) =>
      prevPlayers.map((p) =>
        p.id === currPlayer.id
          ? { ...p, row: row, col: column, moves: p.moves - 1 }
          : p,
      ),
    );

    if (currPlayer.moves - 1 === 0) {
      handleLand(row, column);
    }
  }

  function handleLand(row, column) {
    setBoard((prevBoard) =>
      prevBoard.map((currRow, rIndex) =>
        currRow.map((tile, cIndex) =>
          rIndex === row && cIndex === column
            ? { ...tile, revealed: true }
            : tile,
        ),
      ),
    );

    const landTile = boardGrid[row][column];
    if (landTile.type !== "normal") setPopup(landTile);
    else handleEndTurn();
  }

  function handleBuy(item, state) {
    if (hostView) return;
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== currPlayer.id || p.coins < item.cost) return p;
        const update = { ...p, coins: p.coins - item.cost };

        if (state === "save")
          update.inv = [
            ...(p.inv || []),
            { ...item, instanceId: crypto.randomUUID() },
          ];
        else if (state === "use")
          update[item.stat] = (p[item.stat] || 0) + item.effects;

        return update;
      }),
    );
  }

  function handleClosePopup(result) {
    if (preview) {
      setPopup(null);
      setPreview(false);
      return;
    }
    if (result) {
      setPlayers((prevPlayers) =>
        prevPlayers.map((p) => {
          if (p.id === currPlayer.id) {
            const updated = {...p };

            if (result.stat) updated[result.stat] = Math.max(0, p[result.stat] || 0) + result.effects; 

            if (result.hp !== undefined) updated.hp = result.hp;

            return updated; 
          }

          return p; 
        })
      )
      setPopup(null);
      handleEndTurn();
    }
  }
  function handleEndTurn() {
    setTurnIndex((prevIndex) => (prevIndex + 1) % inPlay.length);
    if (gameView) {
      setCurrPage("dice");
      setPage("dice");
    }
  }

  function handleSelectPlayer(player) {
    setSelected(player);
    setPage("card");
  }

  function handleHostView(tile) {
    if (tile.type === "normal") return;
    setPreview(true);

    setPopup(tile);
  }
  return (
    <>
      <header>
        <div className="left">
          <button
            onClick={() => {
              setGameView((prev) => !prev);
              setPage(currPage);
            }}
            className="gameview navBtn"
          >
            {gameView ? "Exit Game View" : "Game View"}
          </button>
          <button
            onClick={() => {
              setHostView((prev) => !prev);
            }}
            className="navBtn"
          >
            {" "}
            {hostView ? "Exit Host View" : "Host View"}{" "}
          </button>
        </div>
        <div className="title"> Game Night </div>
        <nav>
          <button onClick={() => manualNav("board")} className="navBtn">
            Board
          </button>

          <button
            onClick={() => {
              manualNav("card");
              setSelected(myPlayer);
            }}
            className="navBtn"
          >
            Player Card
          </button>

          <button onClick={() => manualNav("dice")} className="navBtn">
            Dice
          </button>

          <button onClick={() => manualNav("wheel")} className="navBtn">
            Wheel Spinner
          </button>

          <button onClick={() => manualNav("scoreboard")} className="navBtn">
            Scoreboard
          </button>
        </nav>
      </header>
      <main>
        {page === "board" && (
          <Board
            rows={5}
            columns={5}
            tileGrid={boardGrid}
            tileItems={tileItems}
            players={inPlay}
            atStartSpun={start}
            current={currPlayer}
            move={handleMove}
            land={handleLand}
            popupOpen={Boolean(popup)}
            host={hostView}
            hostPreview={handleHostView}
          />
        )}

        {page === "dice" && (
          <Dice
            atStartSpun={start}
            player={currPlayer}
            setPlayers={setPlayers}
            next={() => {
              setCurrPage("board");
              setPage("board");
            }}
            view={gameView}
          />
        )}

        {page === "card" && (
          <Card
            player={!hostView ? inspectedPlayer : dummy }
            onUse={handleUseItem}
            onBack={() => setPage("scoreboard")}
            isMe={inspectedPlayer.id === myPlayer.id}
          />
        )}

        {page === "wheel" && (
          <Wheel
            starting={start}
            players={players}
            finishedSpun={handleFirstSpin}
          />
        )}

        {page === "scoreboard" && (
          <Scoreboard players={inPlay} selectPlayer={handleSelectPlayer} />
        )}
        {popup && (
          <PopupPage
            tile={popup}
            player={currPlayer}
            onClose={handleClosePopup}
            handleBuy={handleBuy}
            hostView={hostView}
          />
        )}
      </main>
    </>
  );
}

export default App;
