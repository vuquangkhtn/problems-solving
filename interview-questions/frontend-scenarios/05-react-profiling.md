# How would you use React DevTools and browser profiling tools to identify unnecessary renders and performance bottlenecks?

## Key notes

- **Situation:** A React interaction feels slow.
- **Task:** Locate its cause and verify an improvement.
- **Actions:**
  - Reproduce one slow interaction on a representative device and record a baseline.
  - Use React DevTools Profiler to find costly commits and components. Inspect why a component rendered, including prop, state, or context changes, when that detail is available.
  - Record the same interaction in the browser Performance panel to check long tasks, scripting, style and layout, and paint. Use the Network panel if requests or downloads are suspected.
  - Fix the measured cause, then repeat the recording under the same conditions. Account for extra development renders from Strict Mode, and use a profiling-enabled build when measuring production-like React performance.
- **Result:** Compare the before and after interaction and commit times; report an improvement only if the measurements support it.

## Talk track

I would choose a repeatable slow action, such as typing into a search box, and record a baseline on a representative device. In React DevTools Profiler, I would find the costly commits, inspect which components rendered, and check whether their props, state, or context changed. That might reveal a context update causing expensive children to render on every keystroke.

I would record the same action in the browser Performance panel to see whether the time is spent in JavaScript, style and layout, or paint. I would inspect the Network panel if requests look relevant. This tells me whether the delay is in React work or elsewhere in the browser.

I would change the part the profile points to: perhaps move rapidly changing state closer to its consumer, split a broad context, memoize expensive work, or virtualize a long list. Then I would repeat the same measurements and compare both React commit time and the full interaction. I would account for Strict Mode's extra development renders and use a profiling-enabled build if I need production-like React timings.
