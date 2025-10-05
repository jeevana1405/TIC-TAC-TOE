let currentPlayer = "X";
let gameMode = null; // pvp, easy, medium, hard
let board = Array(9).fill(null);

// Show difficulty screen
function showDifficulty() {
  document.getElementById("menu").classList.add("hidden");
  document.getElementById("difficulty").classList.remove("hidden");
}

// Choose mode
function chooseMode(mode) {
  gameMode = mode;
  document.getElementById("menu").classList.add("hidden");
  document.getElementById("difficulty").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");
  startGame();
}

// Go back to menu
function goBackToMenu() {
  document.getElementById("menu").classList.remove("hidden");
  document.getElementById("difficulty").classList.add("hidden");
  document.getElementById("game").classList.add("hidden");
  resetGame();
}

// Start game
function startGame() {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";
  board = Array(9).fill(null);
  currentPlayer = "X";
  document.getElementById("status").textContent = "Player X's Turn";

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.addEventListener("click", () => makeMove(i));
    boardDiv.appendChild(cell);
  }
}

// Handle moves
function makeMove(index) {
  if (board[index] || checkWinner()) return;
  
  board[index] = currentPlayer;
  document.getElementsByClassName("cell")[index].textContent = currentPlayer;

  if (checkWinner()) {
    document.getElementById("status").textContent = `Player ${currentPlayer} Wins!`;
    return;
  }

  if (board.every(cell => cell)) {
    document.getElementById("status").textContent = "It's a Draw!";
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  document.getElementById("status").textContent = `Player ${currentPlayer}'s Turn`;

  if (gameMode !== "pvp" && currentPlayer === "O") {
    setTimeout(computerMove, 500);
  }
}

// Computer move (random for now)
function computerMove() {
  let emptyCells = board.map((val, idx) => val === null ? idx : null).filter(v => v !== null);
  let move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(move);
}

// Check winner
function checkWinner() {
  const winningCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (let combo of winningCombos) {
    const [a,b,c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return true;
    }
  }
  return false;
}

// Restart game
function resetGame() {
  if (!document.getElementById("game").classList.contains("hidden")) {
    startGame();
  }
}
