import "../components.css";


function Tile({ player, tileItem, c, onClick, }) {
  return <button className={`tile ${c} ${tileItem.revealed ? `tile-${tileItem.type}` : ``}`} onClick={onClick} style={{
    backgroundColor: tileItem.revealed ? tileItem.color : ''
  }}> {player ? player.symbol : `${tileItem.revealed ? tileItem.type : ``}` }</button>;
}


function Board({ rows = 5, columns = 5, tileGrid, players, atStartSpun, current, move, land, popupOpen}) {

  return (
    <div className="board-page">
      <div className="top">
      <h1> Board </h1>
        <h2> {atStartSpun ? `` : `In Play: ${current.name} | Moves Left: ${current.moves}`}</h2>
        <button className={`actionBtn`} onClick={() => land(current.row, current.col)} disabled={atStartSpun || popupOpen}> Land </button>
      </div>
      <div className="board">
        {tileGrid.map((row, rowIndex) => {
          return (
            <div className="row" key={rowIndex}>
              {row.map((tileObj, colIndex) => {
                const playerHere = players.find(
                  (p) => p.row === rowIndex && p.col === colIndex,
                );

                const compareRow = Math.abs(rowIndex - current.row);
                const compareCol = Math.abs(colIndex - current.col); 
                const validMove = compareRow + compareCol === 1 && current.moves > 0 && !popupOpen; 
                return (
                  <Tile key={`${rowIndex} - ${colIndex}`}  player={playerHere} tileItem={tileObj} c={validMove ? 'validTile' : ''} onClick={()=> validMove && move(rowIndex, colIndex)}/>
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
