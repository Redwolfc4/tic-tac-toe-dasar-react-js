import { useState } from "react";
import Board from "./components/Board";

function Game() {
  const [xIsNext, setXIsNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const currentSquares = history[currentMove];

  function jumpTo(nextMove) {
    setCurrentMove(nextMove); //ke berapa
    setXIsNext(nextMove % 2 === 0); //genap == x ganjil == o
  }

  function handlePlay(nextSquaress) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquaress];
    console.log("nextHistory", nextHistory);
    setCurrentMove(nextHistory.length - 1);
    setHistory(nextHistory);
    setXIsNext(!xIsNext); //x->o o->x
  }

  const moves = history.map((squares, move) => {
    const description = move ? `Go to move #${move}` : "Go to game start";
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

export default Game;
