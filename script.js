const gameCells = document.querySelectorAll('.cell');
const player1 = document.querySelector('.player1');
const player2 = document.querySelector('.player2');
const restartBtn = document.querySelector('.restartBtn');

let currentPlayer = '🥞';
let nextPlayer = '🍪';
let playerTurn = currentPlayer;

const startGame = () => {
    gameCells.forEach(cell => {
        cell.addEventListener('click', handleClick);
    });
}

const handleClick = (e) => {
    if (e.target.textContent === '') {
        e.target.textContent = playerTurn;
        
        if (checkWin()) {
            console.log(`Player ${playerTurn} is a winner!`);
            disableCells(); 
        } 
        else if (checkTie()) {
            console.log("It's a Tie!");
            disableCells(); 
        } 
        else {
            changePlayer(); 
        }
    }
}

const changePlayer = () => {
    playerTurn = playerTurn === currentPlayer ? nextPlayer : currentPlayer;
}

const checkWin = () => {
    const winningConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8],        [0, 4, 8], [2, 4, 6]             
    ];

    return winningConditions.some(condition => {
        return condition.every(index => {
            return gameCells[index].textContent === playerTurn;
        });
    });
}

const checkTie = () => {
    let emptyCellsCount = 0;
    gameCells.forEach(cell => {
        if (cell.textContent === '') {
            emptyCellsCount++;
        }
    });
    return emptyCellsCount === 0 && !checkWin();
}

const disableCells = () => {
    gameCells.forEach(cell => {
        cell.removeEventListener('click', handleClick);
        cell.classList.add('disabled');
    });
}

restartBtn.addEventListener('click', () => {
    gameCells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('disabled');
    });
    playerTurn = currentPlayer; 
    startGame();             
    console.log("Game restarted!");
});
startGame();
