// ===================================
// Game State Variables
// ===================================

/**
 * Game board state - tracks X, O, or empty spaces
 */
let gameBoard = ['', '', '', '', '', '', '', '', ''];

/**
 * Current player ('X' or 'O')
 */
let currentPlayer = 'X';

/**
 * Game active status
 */
let gameActive = true;

/**
 * Score tracking
 */
let scores = {
    X: 0,
    O: 0,
    draws: 0,
    totalGames: 0
};

/**
 * All possible winning combinations
 */
const WINNING_COMBINATIONS = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal top-left to bottom-right
    [2, 4, 6]  // Diagonal top-right to bottom-left
];

/**
 * DOM Elements
 */
const cells = document.querySelectorAll('.cell');
const gameBoard_element = document.getElementById('gameBoard');
const currentPlayerDisplay = document.getElementById('currentPlayer');
const gameMessage = document.getElementById('gameMessage');
const resetBtn = document.getElementById('resetBtn');
const newGameBtn = document.getElementById('newGameBtn');
const playerXBox = document.getElementById('playerXBox');
const playerOBox = document.getElementById('playerOBox');
const scoreXDisplay = document.getElementById('scoreX');
const scoreODisplay = document.getElementById('scoreO');
const totalGamesDisplay = document.getElementById('totalGames');
const totalDrawsDisplay = document.getElementById('totalDraws');
const winOverlay = document.getElementById('winOverlay');
const winTitle = document.getElementById('winTitle');
const winSubtitle = document.getElementById('winSubtitle');
const winIcon = document.getElementById('winIcon');
const playAgainBtn = document.getElementById('playAgainBtn');
const turnDisplay = document.getElementById('turnDisplay');

// ===================================
// Utility Functions
// ===================================

/**
 * Creates SVG for X mark
 */
function createXMark() {
    return `
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>
            <line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>
        </svg>
    `;
}

/**
 * Creates SVG for O mark
 */
function createOMark() {
    return `
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="8" fill="none"/>
        </svg>
    `;
}

/**
 * Updates the current player display
 */
function updatePlayerDisplay() {
    const symbol = currentPlayer === 'X' ? createXMark() : createOMark();
    const playerClass = currentPlayer === 'X' ? 'x-turn' : 'o-turn';
    
    currentPlayerDisplay.innerHTML = `
        <svg class="player-symbol" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            ${currentPlayer === 'X' 
                ? '<line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>'
                : '<circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="8" fill="none"/>'
            }
        </svg>
        Player ${currentPlayer}
    `;
    
    currentPlayerDisplay.className = `current-player ${playerClass}`;
    
    // Update active player box
    playerXBox.classList.toggle('active', currentPlayer === 'X');
    playerOBox.classList.toggle('active', currentPlayer === 'O');
}

/**
 * Updates score displays
 */
function updateScoreDisplay() {
    scoreXDisplay.textContent = scores.X;
    scoreODisplay.textContent = scores.O;
    totalGamesDisplay.textContent = scores.totalGames;
    totalDrawsDisplay.textContent = scores.draws;
}

// ===================================
// Game Logic Functions
// ===================================

/**
 * Handles cell click
 */
function handleCellClick(event) {
    const cell = event.target;
    const cellIndex = parseInt(cell.getAttribute('data-cell-index'));
    
    // Ignore if cell is already taken or game is over
    if (gameBoard[cellIndex] !== '' || !gameActive) {
        return;
    }
    
    // Update game state
    gameBoard[cellIndex] = currentPlayer;
    cell.classList.add('taken', currentPlayer.toLowerCase());
    
    // Add appropriate mark
    if (currentPlayer === 'X') {
        cell.innerHTML = createXMark();
    } else {
        cell.innerHTML = createOMark();
    }
    
    // Check for win or draw
    checkGameResult();
}

/**
 * Checks for win or draw condition
 */
function checkGameResult() {
    let roundWon = false;
    let winningCombination = null;
    
    // Check all winning combinations
    for (let combo of WINNING_COMBINATIONS) {
        const [a, b, c] = combo;
        
        if (gameBoard[a] && 
            gameBoard[a] === gameBoard[b] && 
            gameBoard[a] === gameBoard[c]) {
            roundWon = true;
            winningCombination = combo;
            break;
        }
    }
    
    if (roundWon) {
        handleWin(winningCombination);
        return;
    }
    
    // Check for draw
    if (!gameBoard.includes('')) {
        handleDraw();
        return;
    }
    
    // Switch player
    switchPlayer();
}

/**
 * Handles win condition
 */
function handleWin(winningCombination) {
    gameActive = false;
    
    // Highlight winning cells
    winningCombination.forEach(index => {
        cells[index].classList.add('winning');
    });
    
    // Update scores
    scores[currentPlayer]++;
    scores.totalGames++;
    updateScoreDisplay();
    
    // Show win message
    showMessage(`Player ${currentPlayer} Wins! 🎉`, 'winner');
    
    // Show win overlay with delay
    setTimeout(() => {
        showWinOverlay('win');
    }, 1000);
}

/**
 * Handles draw condition
 */
function handleDraw() {
    gameActive = false;
    
    // Update scores
    scores.draws++;
    scores.totalGames++;
    updateScoreDisplay();
    
    // Show draw message
    showMessage("It's a Draw! 🤝", 'draw');
    
    // Show draw overlay with delay
    setTimeout(() => {
        showWinOverlay('draw');
    }, 1000);
}

/**
 * Switches to the next player
 */
function switchPlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updatePlayerDisplay();
}

/**
 * Shows game message
 */
function showMessage(message, type) {
    gameMessage.textContent = message;
    gameMessage.className = `game-message show ${type}`;
    
    // Auto-hide after 3 seconds if game is active
    if (gameActive) {
        setTimeout(() => {
            gameMessage.classList.remove('show');
        }, 3000);
    }
}

/**
 * Shows win/draw overlay
 */
function showWinOverlay(result) {
    if (result === 'win') {
        winIcon.textContent = currentPlayer === 'X' ? '❌' : '⭕';
        winTitle.textContent = `Player ${currentPlayer} Wins!`;
        winTitle.className = currentPlayer === 'X' ? 'win-title x-wins' : 'win-title o-wins';
        winSubtitle.textContent = `Congratulations! Player ${currentPlayer} has won the game!`;
    } else {
        winIcon.textContent = '🤝';
        winTitle.textContent = "It's a Draw!";
        winTitle.className = 'win-title draw';
        winSubtitle.textContent = "Well played! The game ended in a tie.";
    }
    
    winOverlay.classList.add('show');
}

/**
 * Hides win overlay
 */
function hideWinOverlay() {
    winOverlay.classList.remove('show');
}

// ===================================
// Reset and New Game Functions
// ===================================

/**
 * Resets the game board only
 */
function resetGame() {
    // Reset game state
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    
    // Clear all cells
    cells.forEach(cell => {
        cell.innerHTML = '';
        cell.classList.remove('taken', 'x', 'o', 'winning');
    });
    
    // Hide message
    gameMessage.classList.remove('show');
    
    // Update display
    updatePlayerDisplay();
    
    // Hide overlay
    hideWinOverlay();
    
    // Add reset animation
    gameBoard_element.style.animation = 'none';
    setTimeout(() => {
        gameBoard_element.style.animation = 'scaleIn 0.4s ease';
    }, 10);
}

/**
 * Starts a completely new game (resets scores too)
 */
function newGame() {
    // Confirm if there are existing scores
    if (scores.totalGames > 0) {
        const confirmNew = confirm('Start a new game? This will reset all scores.');
        if (!confirmNew) return;
    }
    
    // Reset scores
    scores = {
        X: 0,
        O: 0,
        draws: 0,
        totalGames: 0
    };
    
    updateScoreDisplay();
    resetGame();
}

// ===================================
// Event Listeners
// ===================================

/**
 * Add click listeners to all cells
 */
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
    
    // Add hover effect sound (optional - can be enabled with sound library)
    cell.addEventListener('mouseenter', () => {
        if (!cell.classList.contains('taken') && gameActive) {
            cell.style.transform = 'scale(1.05)';
        }
    });
    
    cell.addEventListener('mouseleave', () => {
        if (!cell.classList.contains('taken')) {
            cell.style.transform = '';
        }
    });
});

/**
 * Reset button click
 */
resetBtn.addEventListener('click', () => {
    resetGame();
    
    // Button animation
    resetBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        resetBtn.style.transform = '';
    }, 100);
});

/**
 * New game button click
 */
newGameBtn.addEventListener('click', () => {
    newGame();
    
    // Button animation
    newGameBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        newGameBtn.style.transform = '';
    }, 100);
});

/**
 * Play again button click (in overlay)
 */
playAgainBtn.addEventListener('click', () => {
    resetGame();
});

/**
 * Keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
    // Prevent shortcuts when overlay is visible
    if (winOverlay.classList.contains('show')) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            resetGame();
        }
        return;
    }
    
    switch(e.key.toLowerCase()) {
        case 'r': // R - Reset
            e.preventDefault();
            resetGame();
            break;
        case 'n': // N - New Game
            e.preventDefault();
            newGame();
            break;
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
            // Number keys to select cells (1-9)
            e.preventDefault();
            const cellIndex = parseInt(e.key) - 1;
            if (gameBoard[cellIndex] === '' && gameActive) {
                cells[cellIndex].click();
            }
            break;
    }
});

/**
 * Click outside overlay to close
 */
winOverlay.addEventListener('click', (e) => {
    if (e.target === winOverlay) {
        resetGame();
    }
});

// ===================================
// Initialization
// ===================================

/**
 * Initialize the game
 */
function init() {
    updatePlayerDisplay();
    updateScoreDisplay();
    
    console.log('%c 🎮 Tic-Tac-Toe Game ', 'background: linear-gradient(135deg, #f43f5e 0%, #3b82f6 100%); color: white; font-size: 16px; padding: 10px;');
    console.log('%c Keyboard Shortcuts: ', 'color: #8b5cf6; font-size: 14px; font-weight: bold;');
    console.log('  R - Reset Game');
    console.log('  N - New Game (Reset Scores)');
    console.log('  1-9 - Select Cell by Number');
    console.log('%c Developed for Prodigy InfoTech - Task WD_03 ', 'color: #3b82f6; font-size: 12px; margin-top: 10px;');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===================================
// AI Player (Optional Enhancement)
// ===================================

/**
 * Simple AI move generator (can be enabled for single-player mode)
 * This is commented out but can be integrated for future enhancement
 */
/*
function getAIMove() {
    // Find empty cells
    const emptyCells = gameBoard
        .map((cell, index) => cell === '' ? index : null)
        .filter(index => index !== null);
    
    // Random move from empty cells
    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    return emptyCells[randomIndex];
}
*/

// ===================================
// Local Storage (Optional Enhancement)
// ===================================

/**
 * Save scores to local storage
 */
function saveScores() {
    localStorage.setItem('ticTacToeScores', JSON.stringify(scores));
}

/**
 * Load scores from local storage
 */
function loadScores() {
    const savedScores = localStorage.getItem('ticTacToeScores');
    if (savedScores) {
        scores = JSON.parse(savedScores);
        updateScoreDisplay();
    }
}

// Uncomment to enable score persistence
// loadScores();
// Update saveScores() call in handleWin() and handleDraw() functions
