# Your React application renders 100K+ records. How would you optimize the UI without compromising user experience?

## Key notes

- **Situation:** A React view must handle over 100,000 records without sluggish loading, scrolling, or input.
- **Task:** Keep search, navigation, and selection responsive while preserving access to the full dataset.
- **Actions:**
  - Profile with React DevTools and browser Performance tools to locate network, processing, rendering, or layout costs on a representative device.
  - Fetch bounded pages with server-side filtering and sorting where appropriate; cache or prefetch pages if measurements justify it.
  - Virtualize rows with small overscan, stable record IDs, and light row components.
  - Debounce search requests or defer expensive updates; add memoization only for measured repeated work.
  - Check loading states, keyboard and screen-reader navigation, focus, scroll restoration, and access to distant records.
- **Result:** Compare load time, input latency, scroll smoothness, memory, and task completion against the baseline. Tune page size and overscan from evidence.

## Talk track

"I would first profile a realistic dataset on a typical device. The bottleneck might be downloading records, filtering them, rendering rows, or browser layout. If we are transferring everything, I would fetch bounded pages and move filtering and sorting to the server. I would virtualize the list so the DOM holds only visible rows and a small buffer, using stable IDs and lightweight row components. I would keep search responsive by debouncing requests or deferring expensive result updates, then use memoization only where the profiler shows repeated work. I would also test keyboard focus, screen-reader navigation, loading states, and scroll restoration. Finally, I would compare load time, input latency, scrolling, and memory with the baseline, and tune the page size and render buffer from those measurements."
