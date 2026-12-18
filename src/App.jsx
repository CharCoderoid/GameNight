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
    { id: 1, playing: false, role:"Host", name: 'Kelly', symbol: '🐰', points: 60, coins: 10, hp: 100, row: 3, col: 2, inv:["stool", "chair", "mouse", "computer"], turn: 0},
    { id: 2, playing: true, role:"Player", name: 'Alice', symbol: '🐼', points: 70, coins: 10, hp: 100, row: 2, col: 2, inv:["sword", "shield"], turn: 0},
  ])

  const myPlayer = players[0]; //The player logged in 
  const currPlayer = players[1]; //The player in play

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
      {page === 'board' && <Board rows={5} columns={5} players={players}/>} 
      {page === 'card' && <Card player={myPlayer}/>} 
      {page === 'dice' && <Dice player={currPlayer} setPlayers={setPlayers}/>} 
      {page === 'wheel' && <Wheel players={players}/>} 
      {page === 'scoreboard' && <Scoreboard players={players}/>} 
    </main>
    </>
  )
}

export default App
