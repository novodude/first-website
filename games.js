// ── Cookie Clicker ──────────────────────────────────────────────
let cookies = 0;
let cps = 0;
let clickPower = 1;

const upgrades = {
  1: { cost: 10,   bought: 0, type: 'click', power: 1,  costMult: 2.5 },
  2: { cost: 50,   bought: 0, type: 'cps',   power: 1,  costMult: 2.5 },
  3: { cost: 200,  bought: 0, type: 'cps',   power: 5,  costMult: 2.5 },
  4: { cost: 1000, bought: 0, type: 'cps',   power: 20, costMult: 2.5 },
  5: { cost: 500,  bought: 0, type: 'click', power: 10, costMult: 3   },
};

function clickCookie() {
  cookies += clickPower;
  updateClickerUI();
}

function buyUpgrade(id) {
  const u = upgrades[id];
  if (cookies < u.cost) return;
  cookies -= u.cost;
  u.bought++;
  if (u.type === 'click') clickPower += u.power;
  if (u.type === 'cps')   cps += u.power;
  u.cost = Math.floor(u.cost * u.costMult);
  document.getElementById(`upg${id}cost`).textContent = u.cost;
  updateClickerUI();
}

function updateClickerUI() {
  document.getElementById('cookieCount').textContent = `${Math.floor(cookies)} cookies`;
  document.getElementById('cpsDisplay').textContent = `${cps} per second`;
}

function resetClicker() {
  cookies = 0; cps = 0; clickPower = 1;
  for (const id in upgrades) {
    const u = upgrades[id];
    u.bought = 0;
    const base = { 1:10, 2:50, 3:200, 4:1000, 5:500 };
    u.cost = base[id];
    document.getElementById(`upg${id}cost`).textContent = u.cost;
  }
  updateClickerUI();
}

setInterval(() => {
  if (cps > 0) { cookies += cps; updateClickerUI(); }
}, 1000);


// ── Tic Tac Toe with Minimax ─────────────────────────────────────
let board = Array(9).fill(null);
let gameOver = false;
let scores = { X: 0, O: 0, draw: 0 };

function xoClick(i) {
  if (gameOver || board[i]) return;
  board[i] = 'X';
  renderBoard();
  const winner = checkWinner(board);
  if (winner) { endGame(winner); return; }
  if (board.every(c => c)) { endGame(null); return; }
  document.getElementById('xoStatus').textContent = 'AI is thinking...';
  setTimeout(aiMove, 250);
}

function aiMove() {
  const best = minimax(board, 'O');
  board[best.index] = 'O';
  renderBoard();
  const winner = checkWinner(board);
  if (winner) { endGame(winner); return; }
  if (board.every(c => c)) { endGame(null); return; }
  document.getElementById('xoStatus').textContent = 'Your turn — you are X';
}

function minimax(b, player) {
  const winner = checkWinner(b);
  if (winner === 'O') return { score: 10 };
  if (winner === 'X') return { score: -10 };
  if (b.every(c => c)) return { score: 0 };

  const moves = [];
  for (let i = 0; i < 9; i++) {
    if (b[i]) continue;
    const newB = [...b];
    newB[i] = player;
    const result = minimax(newB, player === 'O' ? 'X' : 'O');
    moves.push({ index: i, score: result.score });
  }

  if (player === 'O') {
    return moves.reduce((best, m) => m.score > best.score ? m : best, { score: -Infinity });
  } else {
    return moves.reduce((best, m) => m.score < best.score ? m : best, { score: Infinity });
  }
}

const WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function checkWinner(b) {
  for (const [a, c, d] of WINS) {
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
  }
  return null;
}

function endGame(winner) {
  gameOver = true;
  if (winner) {
    scores[winner]++;
    const winCombo = WINS.find(([a,c,d]) => board[a] && board[a]===board[c] && board[a]===board[d]);
    if (winCombo) winCombo.forEach(i => {
      document.querySelectorAll('.xo-cell')[i].classList.add('win-cell');
    });
    document.getElementById('xoStatus').textContent = winner === 'X' ? 'You win! 🎉' : 'AI wins. Try again!';
  } else {
    scores.draw++;
    document.getElementById('xoStatus').textContent = "It's a draw!";
  }
  document.getElementById('scoreX').textContent = scores.X;
  document.getElementById('scoreO').textContent = scores.O;
  document.getElementById('scoreDraw').textContent = scores.draw;
}

function renderBoard() {
  const cells = document.querySelectorAll('.xo-cell');
  board.forEach((val, i) => {
    cells[i].textContent = val || '';
    cells[i].className = 'xo-cell';
    if (val) {
      cells[i].classList.add('taken', val === 'X' ? 'x-cell' : 'o-cell');
    }
  });
}

function resetXO() {
  board = Array(9).fill(null);
  gameOver = false;
  renderBoard();
  document.getElementById('xoStatus').textContent = 'Your turn — you are X';
}
