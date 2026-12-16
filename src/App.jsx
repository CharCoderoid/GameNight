import { useState } from 'react'
import './App.css'
import Board from './components/board'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <header>
      <div className="title"> Game Night </div>
    </header>
    <Board/>
    </>
  )
}

export default App
