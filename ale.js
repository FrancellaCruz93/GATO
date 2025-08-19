
(function () {
  const cells = Array.from(document.querySelectorAll('.cell'));
  const status = document.getElementById('status');
  const btnReset = document.getElementById('reset');
  const btnNuevo = document.getElementById('nuevo');
  const scoreX = document.getElementById('scoreX');
  const scoreO = document.getElementById('scoreO');
  const scoreT = document.getElementById('scoreT');

  const WINS = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  let board, current, locked;
  let scores = { X: 0, O: 0, T: 0 };

  function initBoard() {
    board = Array(9).fill(null);
    current = 'X';
    locked = false;
    cells.forEach(c => {
      c.textContent = '';
      c.disabled = false;
      c.classList.remove('win','lose','o');
    });
    updateStatus();
  }

  function updateStatus(msg) {
    status.innerHTML = msg ?? `Turno de <strong>${current}</strong>`;
  }

  function checkWinner() {
    for (const line of WINS) {
      const [a,b,c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line };
      }
    }
    if (board.every(Boolean)) return { winner: null, line: null, draw: true };
    return null;
  }

  function endGame(result) {
    locked = true;
    cells.forEach(c => c.disabled = true);

    if (result.draw) {
      scores.T++;
      scoreT.textContent = scores.T;
      updateStatus('¡Empate!');
      return;
    }

    const { winner, line } = result;
    if (!winner) return;

    if (winner === 'X') { scores.X++; scoreX.textContent = scores.X; }
    else { scores.O++; scoreO.textContent = scores.O; }

    // Marcar celdas ganadoras
    line.forEach(i => {
      cells[i].classList.add('win');
    });

    updateStatus(`Ganó <strong>${winner}</strong> 🎉`);
  }

  function play(index) {
    if (locked || board[index]) return;
    board[index] = current;

    const cell = cells[index];
    cell.textContent = current;
    if (current === 'O') cell.classList.add('o');

    const result = checkWinner();
    if (result) return endGame(result);

    current = current === 'X' ? 'O' : 'X';
    updateStatus();
  }

  // Eventos
  cells.forEach(btn => btn.addEventListener('click', () => play(+btn.dataset.index)));

  btnReset.addEventListener('click', () => {
    scores = { X: 0, O: 0, T: 0 };
    scoreX.textContent = 0;
    scoreO.textContent = 0;
    scoreT.textContent = 0;
    initBoard();
  });

  btnNuevo.addEventListener('click', initBoard);

  // Inicio
  initBoard();
})();

