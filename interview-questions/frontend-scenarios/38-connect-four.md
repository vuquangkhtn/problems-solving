# Build Connect Four

## Key notes

- **Situation:** Two players drop discs into a six by seven board. The first to connect four wins, and a full board with no winner is a draw.
- **Task:** Model the board so that moves, win detection and invalid moves are all simple and correct.
- **Actions:**
  - Keep the board as a two-dimensional array of player or empty cells, and copy it before each move.
  - Drop the disc to the lowest empty slot of the clicked column.
  - Check for a win only around the landed cell, in the four directions that pass through it.
  - Derive a draw from the number of moves equalling the number of cells.
  - Disable full columns, and show a hover preview of where the disc will land.
- **Result:** Wins register in all four directions, a full column is ignored, and a full board reports a draw.

## Talk track

The board is the state, and it is never mutated. Each move produces a new grid, which makes a move history free, and that matters for features such as undo.

The win check is the interesting part. Only a line through the cell that just changed can be new, so I check the four directions around that cell instead of scanning the whole board. The turn order cycles with modulo arithmetic, and the draw falls out of counting moves rather than being stored separately.
