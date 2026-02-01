const board = document.getElementById("board");
const statusText = document.getElementById("status");
const pvpBtn = document.getElementById("pvp");
const cpuBtn = document.getElementById("cpu");

let gameBoard = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let vsComputer = false;

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function createBoard() {
  board.innerHTML = "";
  gameBoard.forEach((_, i) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleClick);
    board.appendChild(cell);
  });
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (!gameActive || gameBoard[index]) return;

  makeMove(index, currentPlayer);

  if (checkWinner()) return;

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;

  if (vsComputer && currentPlayer === "O") {
    setTimeout(computerMove, 500);
  }
}

function makeMove(index, player) {
  gameBoard[index] = player;
  board.children[index].textContent = player;
}

function computerMove() {
  const emptyCells = gameBoard
    .map((v,i) => v === "" ? i : null)
    .filter(v => v !== null);

  const move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(move, "O");

  if (checkWinner()) return;

  currentPlayer = "X";
  statusText.textContent = "Player X's turn";
}

function checkWinner() {
  for (const pattern of winPatterns) {
    const [a,b,c] = pattern;
    if (gameBoard[a] &&
        gameBoard[a] === gameBoard[b] &&
        gameBoard[a] === gameBoard[c]) {

      pattern.forEach(i => board.children[i].classList.add("win"));
      statusText.textContent = `🎉 Player ${gameBoard[a]} Wins!`;
      gameActive = false;
      return true;
    }
  }

  if (!gameBoard.includes("")) {
    statusText.textContent = "🤝 It's a Draw!";
    gameActive = false;
    return true;
  }
  return false;
}

function resetGame() {
  gameBoard.fill("");
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";
  createBoard();
}

pvpBtn.onclick = () => {
  vsComputer = false;
  pvpBtn.classList.add("active");
  cpuBtn.classList.remove("active");
  resetGame();
};

cpuBtn.onclick = () => {
  vsComputer = true;
  cpuBtn.classList.add("active");
  pvpBtn.classList.remove("active");
  resetGame();
};

createBoard();