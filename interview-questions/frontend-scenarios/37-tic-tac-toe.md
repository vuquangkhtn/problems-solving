# Build tic-tac-toe, then generalize to N×N with M in a row

Two parts, the second built on the first: the three by three game, then a board of any size with a configurable winning line.

## Part I: 3×3 board

### Key notes

- **Scope:** Two players take turns on a three by three board, with a status line for whose turn it is, the winner or a draw, and a Reset button.
- **Actions:**
  - Keep the board as an array of nine cells, and update it immutably with `slice()`.
  - Derive the winner on each render by checking the eight winning lines.
  - Disable marked cells, and every cell once the game is over.
  - Announce the status with `aria-live="polite"`, and hide the mark itself from assistive technology, since the cell's label already describes it.
- **Check:** All eight winning lines, a draw and a reset mid-game all behave correctly.

### Talk track

The board is one flat array, which makes the win check a short list of eight lines. The winner is derived on every render rather than stored, because it always follows from the board.

For a three by three board, checking every line is cheap. I would note that this does not scale to larger boards, which is what the next part addresses.

## Part II: N×N with M in a row

### Key notes

- **Scope:** The same game on an N by N board, where M marks in a row win.
- **Actions:**
  - Compute the row and column of the last move with `Math.floor(i / n)` and `i % n`.
  - Check only the four lines that pass through that cell, counting consecutive marks in each direction.
  - Store the winner in state, computed once per move instead of on every render.
  - Set the grid columns at runtime with an inline style.
  - Throw when the props are invalid, such as an `m` larger than `n`.
- **Check:** A five by five board with four in a row is won correctly in every direction.

### Talk track

Only the lines through the last move can have changed, so the check is limited to them. That keeps the work proportional to the line length rather than the board.

Two smaller points. The winner is now stored rather than derived, because the check is no longer trivial and only a move can change the result. And the board validates its own props, since some combinations can never produce a winner.
