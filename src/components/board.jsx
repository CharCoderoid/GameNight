function Tile({ player, tileItem, c, onClick, host }) {
  return <button className={`tile ${c} ${tileItem.revealed ? `tile-${tileItem.type}` : ``}`} onClick={onClick} style={{
    backgroundColor: (tileItem.revealed || host) ? tileItem.color : ''
  }}> {player?.length > 0 ? player.map((p) => <span key={p.id}>{p.symbol}</span>) : `${tileItem.revealed ? tileItem.type : ``}` }</button>;
}


function Board({ tileGrid, players, atStartSpun, current, move, land, popupOpen, host, hostPreview}) {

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
                const playerHere = players.filter(
                  (p) => p.row === rowIndex && p.col === colIndex,
                );

                const sortedPlayer = [...playerHere].sort((a,b) => (a.id === current?.id ? -1 : b.id === current?.id ? 1 : 0))

                const compareRow = Math.abs(rowIndex - current?.row);
                const compareCol = Math.abs(colIndex - current?.col); 
                const validMove = !atStartSpun && compareRow + compareCol === 1 && current?.moves > 0 && !popupOpen; 
                return (
                  <Tile key={`${rowIndex} - ${colIndex}`}  player={sortedPlayer} tileItem={tileObj} c={validMove ? 'validTile' : ''} onClick={()=> host ? hostPreview(tileObj) : validMove && move(rowIndex, colIndex)} host={host}/>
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
