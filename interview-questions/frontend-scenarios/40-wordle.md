# Build Wordle

## Key notes

- **Situation:** Six attempts to guess a five-letter word, with green, yellow and gray tile feedback and an on-screen keyboard.
- **Task:** Score guesses correctly, including repeated letters, and handle a keyboard that is both physical and virtual.
- **Actions:**
  - Track a small state machine: in progress, won or lost.
  - Keep the grid as letter and state pairs, with a cursor for the current row and column.
  - Score duplicates with a letter-frequency count. Mark the correct positions first, then present letters only while the count lasts.
  - Listen for `keydown` on the document, ignoring modifier shortcuts and keys pressed on focused buttons.
  - Submit only full rows, and stop accepting input once the game is over.
- **Result:** Words with repeated letters score correctly, clicking an on-screen key and then typing works, and the game ends with a Reset option.

## Talk track

The scoring rule is the heart of it. For a guess with a repeated letter, existence is not enough. Each letter has to be counted, with correct positions claimed before present ones.

Keyboard handling is the other half. A document-level listener has to ignore keys meant for focused buttons, or Enter on a button would count twice. And only a full row can be submitted.

I would keep the game status in a small state machine, so that every action knows whether the game is still running.
