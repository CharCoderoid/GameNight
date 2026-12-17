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
    { id: 1, name: 'Kelly', symbol: '🐰', points: 0, coins: 10, xp: 100, row: 2, col: 2},
  ])

  return (
    <>
    <header>
      <div className="title"> Game Night </div>
      <nav>
        <button onClick={() => setPage('board')}>Board</button>
        <button onClick={() => setPage('card')}>Player Card</button>
        <button onClick={() => setPage('scoreboard')}>Scoreboard</button>
        <button onClick={() => setPage('wheel')}>Wheel Spinner</button>
        <button onClick={() => setPage('dice')}>Dice</button>
      </nav>
    </header>
    <main>
      {page === 'board' && <Board rows={5} columns={5} players={players}/>} 
      {page === 'card' && <Card/>} 
      {page === 'scoreboard' && <Scoreboard/>} 
      {page === 'wheel' && <Wheel/>} 
      {page === 'dice' && <Dice/>} 
    </main>
    </>
  )
}

export default App
