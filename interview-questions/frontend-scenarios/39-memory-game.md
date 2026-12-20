# Build a memory match game

## Key notes

- **Situation:** A grid of face-down cards in pairs. Flip two at a time. A match stays face up, and a mismatch flips back.
- **Task:** Track the flips correctly, including a player who keeps clicking during the flip-back delay.
- **Actions:**
  - Shuffle with Fisher-Yates, so every arrangement is equally likely.
  - Track the flipped indices and a `matched` set, and compare on the second flip.
  - Keep the timeout id in a ref, so a click during the delay can cancel the flip-back.
  - Derive completion from the matched count, and store nothing twice.
  - Validate the props: the total count of cards must divide evenly into pairs.
  - Render the cards as buttons, and disable the matched ones.
- **Result:** A third click during the flip-back delay is handled, and an unplayable configuration is rejected.

## Talk track

The rules are simple: flip, compare, and either keep the cards face up or flip them back after a short delay. The subtle bug is the delay. If the player flips two more cards before it fires, the pending flip-back has to be cancelled, which means its timeout id has to be reachable.

That is why the id belongs in a ref. Stored in state, a later handler would see a stale value, because it closed over an earlier render.

I would also derive as much as possible. The game is over when the matched count reaches the number of pairs, and that needs no extra state.
