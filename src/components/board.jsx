import '../components.css'
import { useState } from 'react';

function Tile(){
    const[value, setValue] = useState(null); 
    function handleClick() {
        setValue('x');
    }
    return <button className="tile" onClick={handleClick}>{value}</button>;
}

function Board() {
    return (
        <>
        <h1> Board </h1>
        <div className="board">
            <div className="row">
                <Tile />
                <Tile />
                <Tile />
                <Tile />
                <Tile />
            </div>
            <div className="row">
                <Tile />
                <Tile />
                <Tile />
                <Tile />
                <Tile />
            </div>
            <div className="row">
                <Tile />
                <Tile />
                <Tile />
                <Tile />
                <Tile />
            </div>
            <div className="row">
                <Tile />
                <Tile />
                <Tile />
                <Tile />
                <Tile />
            </div>
            <div className="row">
                <Tile />
                <Tile />
                <Tile />
                <Tile />
                <Tile />
            </div>
        </div>
        </>
    )
}

export default Board