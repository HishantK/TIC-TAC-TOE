const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let v = [];
let isGameOver = false;

function print(v) {
  boardEl.innerHTML = "";
  let k = 0;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      if (isGameOver) cell.classList.add("game-over");

      const index = k;
      if (v[i][j] === "*") {
        cell.textContent = index;
        cell.classList.add("index-hint");
        cell.addEventListener("click", () => handleMove(index));
      } else {
        cell.textContent = v[i][j];
        cell.classList.add("taken", v[i][j]);
      }

      boardEl.appendChild(cell);
      k++;
    }
  }
}

function terminal(v) {
  const x = "X";
  const o = "O";
  const n = 3;

  for (let i = 0; i < 3; i++) {
    if (v[i][0] === v[i][1] && v[i][0] === v[i][2]) {
      if (v[i][0] === x || v[i][0] === o) return true;
    }
  }
  for (let i = 0; i < 3; i++) {
    if (v[0][i] === v[1][i] && v[0][i] === v[2][i]) {
      if (v[0][i] === x || v[0][i] === o) return true;
    }
  }
  if (v[0][0] === v[1][1] && v[0][0] === v[2][2]) {
    if (v[0][0] === x || v[0][0] === o) return true;
  }
  if (v[0][2] === v[1][1] && v[0][2] === v[2][0]) {
    if (v[0][2] === x || v[0][2] === o) return true;
  }

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (v[i][j] === "*") return false;
    }
  }
  return true;
}

function utility(v) {
  const x = "X";
  const o = "O";

  for (let i = 0; i < 3; i++) {
    if (v[i][0] === v[i][1] && v[i][0] === v[i][2]) {
      if (v[i][0] === x) return 1;
      else if (v[i][0] === o) return -1;
    }
  }
  for (let i = 0; i < 3; i++) {
    if (v[0][i] === v[1][i] && v[0][i] === v[2][i]) {
      if (v[0][i] === x) return 1;
      else if (v[0][i] === o) return -1;
    }
  }
  if (v[0][0] === v[1][1] && v[0][0] === v[2][2]) {
    if (v[0][0] === x) return 1;
    else if (v[0][0] === o) return -1;
  }
  if (v[0][2] === v[1][1] && v[0][2] === v[2][0]) {
    if (v[0][2] === x) return 1;
    else if (v[0][2] === o) return -1;
  }
  return 0;
}

function inpu(v, a, c) {
  const copy = v.map((row) => [...row]);
  switch (a) {
    case 0: copy[0][0] = c; break;
    case 1: copy[0][1] = c; break;
    case 2: copy[0][2] = c; break;
    case 3: copy[1][0] = c; break;
    case 4: copy[1][1] = c; break;
    case 5: copy[1][2] = c; break;
    case 6: copy[2][0] = c; break;
    case 7: copy[2][1] = c; break;
    case 8: copy[2][2] = c; break;
  }
  return copy;
}

function mx_val(v) {
  if (terminal(v)) return utility(v);
  let maxa = -10;
  let k = 0;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (v[i][j] === "*") {
        maxa = Math.max(maxa, mn_val(inpu(v, k, "X")));
      }
      k++;
    }
  }
  return maxa;
}

function mn_val(v) {
  if (terminal(v)) return utility(v);
  let mina = 10;
  let k = 0;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (v[i][j] === "*") {
        mina = Math.min(mina, mx_val(inpu(v, k, "O")));
      }
      k++;
    }
  }
  return mina;
}

function mx(v) {
  if (terminal(v)) return v;
  const choices = [];
  let k = 0;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (v[i][j] === "*") {
        choices.push(k);
      }
      k++;
    }
  }
  let ind = -1;
  let maxa = -10;
  for (let i = 0; i < choices.length; i++) {
    const score = mn_val(inpu(v, choices[i], "X"));
    if (score > maxa) {
      maxa = score;
      ind = choices[i];
    }
  }
  return inpu(v, ind, "X");
}

function mn(v) {
  if (terminal(v)) return v;
  const choices = [];
  let k = 0;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (v[i][j] === "*") {
        choices.push(k);
      }
      k++;
    }
  }
  let ind = -1;
  let mina = 10;
  for (let i = 0; i < choices.length; i++) {
    const score = mx_val(inpu(v, choices[i], "O"));
    if (score < mina) {
      mina = score;
      ind = choices[i];
    }
  }
  return inpu(v, ind, "O");
}

function result(a) {
  isGameOver = true;
  if (a === 1) {
    statusEl.textContent = "Computer won!";
    statusEl.style.color = "#f87171";
  } else if (a === -1) {
    statusEl.textContent = "Player won!";
    statusEl.style.color = "#38bdf8";
  } else {
    statusEl.textContent = "DRAW!";
    statusEl.style.color = "#fbbf24";
  }
}

function computer(v) {
  return mx(v);
}

function handleMove(a) {
  if (isGameOver || v[Math.floor(a / 3)][a % 3] !== "*") return;

  // Player move
  v = inpu(v, a, "O");
  if (terminal(v)) {
    result(utility(v));
    print(v);
    return;
  }

  // Computer move
  v = computer(v);
  if (terminal(v)) {
    result(utility(v));
    print(v);
    return;
  }

  statusEl.textContent = "Your turn (O)";
  print(v);
}

function main() {
  isGameOver = false;
  statusEl.textContent = "Your turn (O) — Choose a cell";
  statusEl.style.color = "#cbd5e1";
  v = [
    ["*", "*", "*"],
    ["*", "*", "*"],
    ["*", "*", "*"],
  ];
  print(v);
}

resetBtn.addEventListener("click", main);
main();
