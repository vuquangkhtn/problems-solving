# Build timed state machines: traffic light and grid lights

Two exercises in timed state: a light that cycles on its own, then cells that switch off in reverse order.

## Part I: traffic light

### Key notes

- **Scope:** A light that cycles green, yellow and red on fixed timers, forever.
- **Actions:**
  - Describe the states in a config object. Each entry holds its duration, the next state and its color.
  - Keep only the current color in state.
  - In an effect keyed on the current color, arm one `setTimeout` for its duration and clear it in the cleanup.
  - Announce the active light with `aria-live="polite"`, and hide the decorative lights from assistive technology.
- **Check:** Unmounting mid-cycle leaves no warnings, and the cycle never drifts or stops.

### Talk track

A config object turns the light into an explicit state machine. The component holds one value, the current color, and an effect schedules the next transition whenever it changes. The same config can describe a two- or four-color light with no change to the component.

The cleanup is the part that matters in an interview. Forgetting to clear the timer causes "setState on unmounted component" errors and leaks. The effect's dependency array is what re-arms the timer on each change, so I would be explicit about why the current color is in it.

## Part II: grid lights

### Key notes

- **Scope:** A grid of cells without its center. Clicking lights a cell. Once all are lit, they switch off one by one, in reverse order of activation, three hundred milliseconds apart.
- **Actions:**
  - Keep one array, the order in which cells were activated, plus a flag for deactivating.
  - Run an interval that removes the last entry each tick, until the array is empty.
  - Use the updater form of `setState` inside the interval, which otherwise reads a stale copy of the array.
  - Copy the array before removing from it.
  - Disable lit cells, so a second click does nothing.
- **Check:** Cells switch off in exact reverse order, and clicks during deactivation are ignored.

### Talk track

The single array is the elegant part. The activation order is the only state needed, and deactivation is just consuming it from the end.

The interval callback is where bugs live. It closes over the array as it was when the callback was created, so it must use the updater form of `setState` to see the latest value. And because state should not be mutated, the last entry is removed from a copy.
