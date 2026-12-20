# Build Whack-a-Mole

## Key notes

- **Situation:** A nine-hole grid where moles pop up at random for a fifteen-second round. Each hit scores, and the round ends with the score and a Play Again option.
- **Task:** Run several timers together without stale values or leaked intervals.
- **Actions:**
  - Sample unique holes with a shuffle, so two moles never share a hole.
  - Run mole spawning and the countdown in effects keyed on `running`.
  - Keep the timer ids in a ref, and clear them on cleanup.
  - Use the updater form of `setState` in the countdown, which otherwise reads stale values.
  - Render the holes as buttons, so the game works by keyboard.
- **Result:** No two moles share a hole, Play Again starts a clean round, and unmounting leaves no timer behind.

## Talk track

This is a timers-in-React question. When `setInterval` is used inside a component, an extremely common source of bugs is accessing stale props and state, so every tick uses the updater form or a ref.

Two more habits. All timers are cleared when the effect re-runs or the component unmounts. And intervals are not precise: if the main thread is busy, callbacks run late. For a fifteen-second game that is fine, and saying so shows that I know the limit.
