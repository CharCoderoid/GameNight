import "../components.css";

function Tile({ player, c, onClick, }) {
  return <button className={`tile ${c}`} onClick={onClick}> {player ? player.symbol : ""}</button>;
}

function Board({ rows = 5, columns = 5, players, atStartSpun, current, move, endTurn}) {
  const grid = Array.from({ length: rows }, () =>
    Array.from({ length: columns }),
  );


  return (
    <div className="board-page">
      <div className="top">
      <h1> Board </h1>
        <h2> {atStartSpun ? `` : `In Play: ${current.name} | Moves Left: ${current.moves}`}</h2>
        <button className={`actionBtn`} onClick={endTurn} disabled={atStartSpun}> End Turn </button>
      </div>
      <div className="board">
        {grid.map((row, rowIndex) => {
          return (
            <div className="row" key={rowIndex}>
              {row.map((_, colIndex) => {
                const playerHere = players.find(
                  (p) => p.row === rowIndex && p.col === colIndex,
                );
                const compareRow = Math.abs(rowIndex - current.row);
                const compareCol = Math.abs(colIndex - current.col); 
                const validMove = compareRow + compareCol === 1 && current.moves > 0; 
                return (
                  <Tile key={`${rowIndex} - ${colIndex}`} player={playerHere} c={validMove ? 'validTile' : ''} onClick={()=> validMove && move(rowIndex, colIndex)}/>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Board;
