(function () {
  const cells = Array.from(document.querySelectorAll('.cell'));
  const statusEl = document.getElementById('status');
  const newGameBtn = document.getElementById('newGameBtn');
  const resetScoresBtn = document.getElementById('resetScoresBtn');
  const scoreXEl = document.getElementById('scoreX');
  const scoreOEl = document.getElementById('scoreO');
  const scoreDrawsEl = document.getElementById('scoreDraws');

  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const scoresKey = 'ttt:scores:v1';
  let scores = { X: 0, O: 0, D: 0 };
  let board = Array(9).fill(null);
  let currentPlayer = 'X';
  let gameOver = false;

  function loadScores() {
    try {
      const raw = localStorage.getItem(scoresKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          scores = { X: parsed.X ?? 0, O: parsed.O ?? 0, D: parsed.D ?? 0 };
        }
      }
    } catch (_) {
      // ignore
    }
  }

  function saveScores() {
    try {
      localStorage.setItem(scoresKey, JSON.stringify(scores));
    } catch (_) {
      // ignore
    }
  }

  function updateScoreboard() {
    scoreXEl.textContent = `X: ${scores.X}`;
    scoreOEl.textContent = `O: ${scores.O}`;
    scoreDrawsEl.textContent = `Draws: ${scores.D}`;
  }

  function setStatus(text) {
    statusEl.textContent = text;
  }

  function startNewGame() {
    board = Array(9).fill(null);
    currentPlayer = 'X';
    gameOver = false;
    cells.forEach((cell) => {
      cell.textContent = '';
      cell.classList.remove('win');
      cell.disabled = false;
    });
    setStatus("X's turn");
  }

  function highlightWinningCells(combo) {
    combo.forEach((i) => cells[i].classList.add('win'));
  }

  function checkWinner() {
    for (const combo of winningCombos) {
      const [a, b, c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], combo };
      }
    }
    if (board.every((v) => v !== null)) return { winner: null, combo: null }; // draw
    return null; // ongoing
  }

  function endGame(result) {
    gameOver = true;
    cells.forEach((cell) => (cell.disabled = true));
    if (result.winner) {
      setStatus(`${result.winner} wins!`);
      highlightWinningCells(result.combo);
      scores[result.winner] += 1;
    } else {
      setStatus('Draw!');
      scores.D += 1;
    }
    updateScoreboard();
    saveScores();
  }

  function handleCellClick(e) {
    if (gameOver) return;
    const index = Number(e.currentTarget.getAttribute('data-index'));
    if (board[index] !== null) return;
    board[index] = currentPlayer;
    e.currentTarget.textContent = currentPlayer;
    const result = checkWinner();
    if (result) {
      endGame(result);
    } else {
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      setStatus(`${currentPlayer}'s turn`);
    }
  }

  function resetScores() {
    scores = { X: 0, O: 0, D: 0 };
    saveScores();
    updateScoreboard();
  }

  // init
  loadScores();
  updateScoreboard();
  startNewGame();

  cells.forEach((cell) => cell.addEventListener('click', handleCellClick));
  newGameBtn.addEventListener('click', startNewGame);
  resetScoresBtn.addEventListener('click', resetScores);
})();

