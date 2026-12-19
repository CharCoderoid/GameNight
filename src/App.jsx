import { useState } from 'react'
import './App.css'
import Board from './components/board'
import Card from './components/playercard'
import Scoreboard from './components/scoreboard'
import Wheel from './components/wheel'
import Dice from './components/dice'

function App() {
  const [page, setPage] = useState('board')
  const [players, setPlayers] = useState([
    { id: 1, playing: true, role:"Host", name: 'Kelly', symbol: '🐶', points: 60, coins: 10, hp: 100, row: 2, col: 2, inv:["stool", "chair", "mouse", "computer"], moves: 0},
    { id: 2, playing: true, role:"Player", name: 'Alice', symbol: '🐼', points: 70, coins: 10, hp: 100, row: 2, col: 2, inv:["sword", "shield"], moves: 0},
  ])

  const [turnIndex, setTurnIndex] = useState(0); 

  const myPlayer = players[0]; //The player logged in 
  
  const inPlay = players.filter((p) => p.playing === true); 
  const currPlayer = inPlay[turnIndex]; 

  
  function handleMove(row, column){
        setPlayers((prevPlayers) =>
            prevPlayers.map((p) => p.id === currPlayer.id ? {...p, row: row, col: column, moves: p.moves - 1} : p 
        )); 

        if (currPlayer.moves - 1 === 0) {
          handleEndTurn();
        }
  }

  function handleEndTurn(){
    setTurnIndex((prevIndex) =>(prevIndex + 1) % inPlay.length); 
    setPage('dice');
  }

  return (
    <>
    <header>
      <div className="title"> Game Night </div>
      <nav>
        <button onClick={() => setPage('board')}>Board</button>
        <button onClick={() => setPage('card')}>Player Card</button>
        <button onClick={() => setPage('dice')}>Dice</button>
        <button onClick={() => setPage('wheel')}>Wheel Spinner</button>
        <button onClick={() => setPage('scoreboard')}>Scoreboard</button>
      </nav>
    </header>
    <main>
      {page === 'board' && <Board rows={5} columns={5} players={inPlay} current={currPlayer} move={handleMove} endTurn={handleEndTurn}/>} 
      {page === 'dice' && <Dice player={currPlayer} setPlayers={setPlayers} next={() => setPage('board')}/>} 
      {page === 'card' && <Card player={myPlayer}/>} 
      {page === 'wheel' && <Wheel players={players}/>} 
      {page === 'scoreboard' && <Scoreboard players={inPlay}/>} 
    </main>
    </>
  )
}

export default App
