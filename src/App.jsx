import { useState } from 'react'
import './App.css'
import Board from './components/board'

function App() {
    const [players, setPlayers] = useState([
    { id: 1, name: 'Kelly', symbol: '🐰', points: 0, coins: 10, xp: 100, row: 2, col: 2},
  ])

  return (
    <>
    <header>
      <div className="title"> Game Night </div>
    </header>
    <Board rows={5} columns={5} players={players}/>
    </>
  )
}

export default App
