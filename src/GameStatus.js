function GameStatus(props) {
    return (
        <div>
            <div id="turnStatus">
                { props.turnStatus === 1 ? <span style={{color: 'red'}}>Player 1's turn (X)</span> 
                                    : <span style={{color: 'green'}}>Player 2's turn (O)</span>}
            </div>
            <div id="winnerStatus">
                {props.isGameOver && props.turnStatus === 1 ? <span style={{color: 'red'}}>PLAYER 1 WINS!!! (Refresh to Play again)</span> : <span />}
                {props.isGameOver && props.turnStatus === 2 ? <span style={{color: 'green'}}>PLAYER 2 WINS!!! (Refresh to Play again)</span> : <span />}
                {props.moves.length === 9 ? <span>No Moves Left. It's a Draw! (Refresh to Play Again)</span> : <span />}
            </div>
        </div>
    );
}

export default GameStatus;