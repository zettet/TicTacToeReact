const checkGameOver = (moves) => {
    const winningStates = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6]
    ];

    let winnerFound = false;
    winningStates.forEach(winningState => {
      let winningMove1 = moves.find(move => move.index === winningState[0]);
      let winningMove2 = moves.find(move => move.index === winningState[1]);
      let winningMove3 = moves.find(move => move.index === winningState[2]);

      let allMovesFound = (winningMove1 && winningMove2 && winningMove3);

      if(allMovesFound) {
        let allMovesBySamePlayer = (winningMove1.player === winningMove2.player
          && winningMove1.player === winningMove3.player);
        if(allMovesFound && allMovesBySamePlayer) {
          console.log("this was a winning move")
          winnerFound = true;
        }
      }
    })
    return winnerFound;
  }

  export default checkGameOver;