import { useState } from 'react'
import './App.css'
import Board from './components/board'

function App() {
  const [count, setCount] = useState(0)
    const [players, setPlayers] = useState([
    { id: 1, name: 'Alex', symbol: '🦊', row: 0, col: 2},
    { id: 2, name: 'Sam', symbol: '🐸',  row: 1, col: 2 },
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
