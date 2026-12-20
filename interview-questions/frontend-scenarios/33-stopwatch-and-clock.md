# Build a stopwatch and a digital clock

Two timer exercises, each with its own lesson: measuring elapsed time accurately, then re-rendering on a schedule.

## Part I: stopwatch

### Key notes

- **Scope:** A stopwatch with Start/Stop and Reset, showing elapsed time down to the millisecond. Clicking the time itself also toggles it.
- **Actions:**
  - Read the clock on every tick and add the real elapsed time to a total, instead of counting ticks.
  - Keep the timer id in state, `null` when stopped, and the time of the last tick in a ref.
  - Derive the running state from whether a timer id exists.
  - Clear the interval on unmount.
  - Render the time display as a `<button>`, so it is focusable and works with the keyboard.
- **Check:** After a minute the stopwatch matches a reference clock, and stopping mid-tick loses no time.

### Talk track

The `setInterval` delay is not reliable. If the main thread is busy, callbacks run late, so adding a fixed step per tick drifts from real time. Reading `Date.now()` on each tick and accumulating the difference measures true elapsed time.

The other details are habits. Keep the timer id so it can be cleared. Derive the running state instead of storing it twice. And use a real button for the clickable display, rather than a `div` with a click handler that keyboard users can never reach.

## Part II: digital clock

### Key notes

- **Scope:** The current time in hours, minutes and seconds, with each digit drawn from individual segments.
- **Actions:**
  - Wrap the timing in a `useCurrentDate` hook: a `Date` in state, refreshed by `setInterval`, with cleanup on unmount.
  - Choose the interval deliberately. The source picks 100 ms as a balance between accuracy and cost.
  - Extract the digits with division and modulo, and draw the segments with CSS borders.
  - Wrap the display in a `<time datetime>` element, and mark the presentational segments `aria-hidden`.
- **Check:** Unmounting mid-tick leaves no warnings, and a screen reader reads the time once.

### Talk track

An uncleared interval keeps calling `setState` on an unmounted component, which is both an error and a leak, so the cleanup is the first thing to mention. The interval size is a trade-off: every millisecond is expensive, and a full second can be visibly late.

For accessibility, the segment drawing is decoration. The meaningful content is the time itself, so it gets a semantic `<time>` element and the visual parts are hidden from assistive technology. Fast-changing values should also stay out of `aria-live`, or the screen reader would talk constantly.
