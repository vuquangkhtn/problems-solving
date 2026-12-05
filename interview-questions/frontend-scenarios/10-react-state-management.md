# How would you structure state management in a complex React application to minimize unnecessary re-renders?

## Key notes

- **Situation:** Shared state updates cause unrelated React components to render.
- **Task:** Define state ownership and keep updates focused.
- **Actions:**
  - Keep temporary UI state near its consumers; lift it to the closest common owner only when needed.
  - Handle fetched data with a query cache. Reserve shared client state for values used across distant features.
  - Split broad contexts by concern. Use narrow store selectors when components need different slices of shared state.
  - Derive values instead of duplicating state. Memoize expensive work or components only where profiling shows a benefit.
  - Profile a repeatable interaction before and after, and check that key flows still work.
- **Result:** Confirm fewer unrelated renders and a responsive interaction without breaking behavior.

## Talk track

I would start by mapping who reads and changes each piece of state. A menu or form draft would stay local. If siblings need a value, I would move it to their nearest common owner. I would manage fetched data with a query cache rather than copy it into a global store, because caching and invalidation have their own lifecycle.

For state shared across distant features, I would choose a clear owner. I would split a context that holds frequently changing, unrelated values, since its consumers can render whenever its value changes. If a store is justified, I would use selectors so components subscribe to the slices they need. I would derive values instead of storing duplicates.

Finally, I would profile a repeatable slow interaction. I would memoize only work the profile identifies as costly, then measure again and verify edits, navigation, and server data still work correctly.
