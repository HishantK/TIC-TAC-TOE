# Tic-Tac-Toe with Minimax

A simple Tic-Tac-Toe game that uses the **Minimax** algorithm from adversarial search. You play as `O`, while the computer plays optimally as `X`.

The project includes both a browser-based interface and a console implementation.

## Features

- Interactive 3 x 3 Tic-Tac-Toe board
- Computer opponent powered by Minimax
- Terminal-state detection for wins and draws
- Input validation for both implementations
- Restart button in the browser version
- Responsive, lightweight front-end

## How It Works

Minimax explores all possible moves to choose the best result for the computer:

- `X` is the maximizing player and tries to win.
- `O` is the minimizing player and tries to prevent `X` from winning.
- Winning scores `+1`
- Losing scores `-1`
- A draw scores `0`

The `mx_val` and `mn_val` functions alternate between maximizing and minimizing until they reach a terminal board state.

## Web Version

Open `index.html` in a browser, or serve the folder with a local HTTP server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

Click a numbered empty cell to place `O`. The computer responds with `X`. Use **Restart Game** to start a new round.

## Console Version

Compile the C++ implementation:

```bash
g++ main.cpp -o main
```

Run it:

```bash
./main
```

On Windows:

```powershell
.\main.exe
```

The console board uses these index positions:

```text
0 | 1 | 2
---------
3 | 4 | 5
---------
6 | 7 | 8
```

Enter an empty index to place `O`.

## Project Files

- `index.html` - Web page structure
- `style.css` - Board and page styling
- `script.js` - Browser game logic and Minimax implementation
- `main.cpp` - Console game implementation
- `main.exe` - Prebuilt Windows executable

