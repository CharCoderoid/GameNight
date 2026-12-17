import '../components.css'
import { useState } from 'react';

function Tile(){
    const[value, setValue] = useState(null); 
    function handleClick() {
        setValue('x');
    }
    return <button className="tile" onClick={handleClick}>{value}</button>;
}

function Board({rows=5, columns=5}) {
    const grid = Array.from({ length: rows }, () => Array.from({ length: columns }));
    return (
        <>
        <h1> Board </h1>
        <div className="board">
            {grid.map((row, rowIndex) => (
                <div className="row">
                    {row.map((_, colIndex) => (
                        <Tile key={`${rowIndex} - ${colIndex}`} />
                    ))}
                </div>
            ))}
        </div>
        </>
    )
}

export default Board