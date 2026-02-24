# PRODIGY_WD_03 - Tic-Tac-Toe Web Application

A modern, interactive Tic-Tac-Toe game built with HTML, CSS, and JavaScript. Features two-player gameplay, win detection, score tracking, smooth animations, and a beautiful dark-themed UI.

## 📋 Project Description

This project is a fully functional Tic-Tac-Toe game created as part of the Prodigy InfoTech Web Development Internship (Task 03). The game provides an engaging two-player experience with automatic win/draw detection, winning combination highlighting, score tracking, and smooth animations.

Classic Tic-Tac-Toe gameplay with a modern twist - featuring a sleek dark theme, animated player turns, and real-time statistics.

## 🎮 Game Rules

### How to Play
1. **Players**: Two players take turns - Player X and Player O
2. **Objective**: Be the first to get 3 of your marks in a row
3. **Winning**: A player wins by placing three marks in:
   - Horizontal row (top, middle, or bottom)
   - Vertical column (left, middle, or right)
   - Diagonal line (top-left to bottom-right or top-right to bottom-left)
4. **Draw**: If all 9 squares are filled and no player has won, the game is a draw
5. **New Round**: After a win or draw, click "Play Again" to start a new round

## ✨ Features

### Core Gameplay
- **3x3 Grid Layout**: Classic Tic-Tac-Toe board with visual grid
- **Two-Player Mode**: Alternating turns between Player X and Player O
- **Turn Indicator**: Visual display showing whose turn it is
- **Move Validation**: Prevents invalid moves (clicking occupied cells)
- **Win Detection**: Automatically detects all 8 possible winning combinations
- **Draw Detection**: Identifies when the board is full with no winner
- **Winning Highlight**: Animated highlighting of the winning combination
- **Game Over Overlay**: Beautiful modal displaying the winner or draw

### Advanced Features
- **Score Tracking**: Keeps track of wins for both players
- **Statistics**: 
  - Player X wins
  - Player O wins
  - Total games played
  - Total draws
- **Reset Game**: Clear the board and continue with current scores
- **New Game**: Start fresh with reset scores
- **Active Player Indicator**: Visual highlighting of current player
- **Keyboard Shortcuts**:
  - `R` - Reset current game
  - `N` - Start new game (reset scores)
  - `1-9` - Select cells by number
  - `Enter/Space` - Play again (when overlay is shown)

### User Interface
- **Dark Theme**: Modern dark color scheme with gradient accents
- **Smooth Animations**: 
  - Cell pop-in when marked
  - Winning cells pulse animation
  - Overlay bounce animation
  - Button hover effects
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Visual Feedback**: Real-time updates for all interactions
- **Player Colors**: 
  - Player X: Red/Pink gradient
  - Player O: Blue/Purple gradient

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Advanced styling:
  - CSS Grid for board layout
  - CSS Variables for theming
  - Keyframe animations
  - Flexbox for responsive layout
  - Gradient effects
  - Backdrop filters
- **JavaScript (ES6+)** - Game logic:
  - Array manipulation for game state
  - Win condition algorithms
  - Event handling
  - DOM manipulation
  - Template literals
  - Arrow functions
  - Modular code structure

## 📁 Project Structure

```
PRODIGY_WD_03/
│
├── index.html          # Game structure and layout
├── style.css           # Styling and animations
├── script.js           # Game logic and interactivity
└── README.md           # Project documentation
```

## 🚀 How to Run

### Option 1: Direct Open
1. Download or clone this repository
2. Navigate to the `PRODIGY_WD_03` folder
3. Double-click `index.html` to open in your browser

### Option 2: Live Server (Recommended)
1. Install [VS Code](https://code.visualstudio.com/)
2. Install the "Live Server" extension
3. Right-click `index.html` and select "Open with Live Server"

### Option 3: Python HTTP Server
```bash
cd PRODIGY_WD_03
python -m http.server 8000
```
Open `http://localhost:8000` in your browser

## 💡 How to Play

### Starting the Game

1. The game starts with Player X's turn
2. Click any empty cell to place your mark
3. The turn automatically switches to the other player
4. Continue until someone wins or the board is full

### Winning the Game

- Get three of your marks in a row (horizontally, vertically, or diagonally)
- The winning combination will be highlighted
- A victory overlay will appear
- Your score will be updated

### Game Controls

- **Reset Game**: Clears the board, keeps scores
- **New Game**: Resets board and all scores
- **Play Again**: Appears after game ends, starts new round

## 🎨 Color Scheme (Dark Theme)

- **Background**: `#0a0e27` (Deep Navy)
- **Card Background**: `#1e2442` (Dark Blue)
- **Player X**: `#f43f5e` (Rose Red)
- **Player O**: `#3b82f6` (Bright Blue)
- **Accent**: `#8b5cf6` (Purple)
- **Win Highlight**: `#10b981` (Emerald Green)

## 🔧 Technical Implementation

### Game State Management

```javascript
// Game board represented as array
let gameBoard = ['', '', '', '', '', '', '', '', ''];

// Winning combinations
const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]              // Diagonals
];
```

### Win Detection Algorithm

```javascript
for (let combo of WINNING_COMBINATIONS) {
    const [a, b, c] = combo;
    if (gameBoard[a] && 
        gameBoard[a] === gameBoard[b] && 
        gameBoard[a] === gameBoard[c]) {
        // Win detected
        return true;
    }
}
```

### Draw Detection

```javascript
// Check if board is full with no winner
if (!gameBoard.includes('')) {
    handleDraw();
}
```

## 📱 Responsive Breakpoints

- **Desktop**: > 768px - Full layout
- **Tablet**: 481px - 768px - Adjusted spacing
- **Mobile**: < 480px - Stacked layout

## ✅ Code Quality Features

- ✅ Clean, modular code structure
- ✅ Comprehensive comments
- ✅ Separation of concerns (HTML/CSS/JS)
- ✅ No inline styles or scripts
- ✅ Semantic HTML5 elements
- ✅ ES6+ JavaScript features
- ✅ Efficient win detection algorithm
- ✅ Proper event handling
- ✅ Error prevention (invalid moves)
- ✅ Accessibility considerations

## 🎯 Key Features Explained

### 1. Win Detection
Checks all 8 possible winning combinations after each move

### 2. Winning Highlight
Automatically highlights the three cells that form the winning combination

### 3. Score Persistence
Tracks wins, draws, and total games played throughout the session

### 4. Turn Management
Automatically switches between players with visual feedback

### 5. Game Overlay
Modal popup with animation to celebrate wins or announce draws

### 6. Keyboard Support
Full keyboard navigation for enhanced accessibility

## 🌐 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 🎓 Learning Outcomes

Through this project, you'll understand:
- Game state management with arrays
- Win condition algorithms
- Event handling and delegation
- DOM manipulation techniques
- CSS animations and transitions
- Responsive design patterns
- Conditional logic implementation
- Modular JavaScript code organization

## 🚀 Future Enhancements

Potential features that could be added:
- **AI Opponent**: Single-player mode with computer AI
- **Difficulty Levels**: Easy, Medium, Hard AI
- **Local Storage**: Persist scores across sessions
- **Sound Effects**: Audio feedback for moves and wins
- **Themes**: Multiple color schemes
- **Timer**: Add time limits per move
- **Multiplayer Online**: Play with friends remotely
- **Undo Move**: Take back the last move
- **Game History**: Track all moves in current game
- **Leaderboard**: Track wins over multiple sessions

## 📝 Winning Combinations

```
Positions:
0 | 1 | 2
---------
3 | 4 | 5
---------
6 | 7 | 8

8 Ways to Win:
- Rows: [0,1,2], [3,4,5], [6,7,8]
- Columns: [0,3,6], [1,4,7], [2,5,8]
- Diagonals: [0,4,8], [2,4,6]
```

## 📄 License

This project is created for educational purposes as part of the Prodigy InfoTech internship program.

## 👨‍💻 Author

Created with ❤️ for Prodigy InfoTech Web Development Internship

**Task**: PRODIGY_WD_03  
**Project**: Tic-Tac-Toe Web Application  
**Date**: February 2026

---

⭐ If you found this project helpful, please consider giving it a star!

## 🤝 Contributing

Feel free to fork this project and add your own enhancements. Suggestions and improvements are welcome!

## 📞 Support

For questions or issues, please create an issue in the repository.

---

**Have Fun Playing! 🎮**
