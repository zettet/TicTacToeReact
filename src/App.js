import './App.css';
import GameStatus from './GameStatus';
import checkGameOver from './GameEvaluator';
import React, {useState} from 'react';

function App() {
  let [turnStatus, setTurnStatus] = useState(1) //turnStatus = 1 means player 1, turnStatus = 2 means player 2
  let [moves, setMoves] = useState([])
  let [isGameOver, setIsGameOver] = useState(false)

  let updateState = (index, turnStatus) => {
    if(!isGameOver) {
      let newMove = {index: index, player: turnStatus}

      if (validateMove(newMove, moves) === false) {
        console.log("invalid move!")
      } else {
        console.log("valid move")
        let newMoves = [newMove, ...moves]
        setMoves(newMoves)
        if (checkGameOver(newMoves)) {
          setIsGameOver(true)
        } else {
          updateTurnStatus(turnStatus)
        }
      }
    }
  }

  function validateMove(newMove, moves) {
    let existingMove = moves.find(move => move.index === newMove.index);
    return existingMove === undefined;
  }

  function renderCell(index, moves) {
    let foundMove = moves.find(move => move.index === index);

    if (foundMove) {
      if (foundMove.player === 1) {
        return <span>X</span>;
      } else {
        return <span>O</span>;
      }
    } else {
      return <span></span>
    }
  }

  function updateTurnStatus(turnStatus) {
    if(turnStatus === 1) {
      setTurnStatus(2);
    } else {
      setTurnStatus(1);
    }
  }

  
  let cells = []
  for(let i = 0; i < 9; i++) {
    cells.push(<div className="cell" data-cell-index={i} key={i} onClick={() => updateState(i, turnStatus)}>{renderCell(i, moves)}</div>)
  }

  return (
    <div>
      <header className="App-header">
        <p>Tic Tac Toe</p>
      </header>
      <GameStatus turnStatus={turnStatus} isGameOver={isGameOver} moves={moves}/>
      <div id="board">
        {cells}
      </div>
    </div>
  );
}

export default App;