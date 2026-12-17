import '../components.css'

function Tile({player}){
    return <button className='tile'> {player ? player.symbol : ''}</button>;
}

function Board({rows=5, columns=5, players}) {
    const grid = Array.from({ length: rows }, () => Array.from({ length: columns }));
    return (
        <>
        <h1> Board </h1>
        <div className="board">
            {grid.map((row, rowIndex) => {
                return(
                <div className="row" key={rowIndex}>
                    {row.map((_, colIndex) => {
                        const playerHere = players.find( (p) => p.row === rowIndex && p.col === colIndex && p.playing); 
                        return( <Tile key={`${rowIndex} - ${colIndex}`}  player={playerHere}/>);
                    })}
                </div>
            )})}
        </div>
        </>
    )
}

export default Board