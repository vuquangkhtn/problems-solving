# A production SPA is consuming more memory over time. How would you investigate and resolve the memory leak?

## Key notes

- **Situation:** Memory rises during a long-lived SPA session.
- **Task:** Confirm the leak, identify retained objects, fix their owner, and verify the result.
- **Actions:**
  - Reproduce a navigation or interaction loop in a production build; compare memory at the same point after garbage collection.
  - Compare DevTools heap snapshots and allocation timelines. Inspect detached DOM nodes and retaining paths.
  - Trace retained objects to listeners, timers, observers, subscriptions, stale async work, or unbounded caches. Add matching cleanup or limits.
  - Reprofile the same loop and add a focused lifecycle regression check.
- **Result:** A stable post-GC baseline, no retained old views, and a working user flow would confirm the fix.

## Talk track

I would first make the symptom repeatable, perhaps by opening and closing one view many times in a production build. Memory naturally rises during work, so I would compare the heap after garbage collection at the same point in each cycle. If retained memory keeps climbing, I would take heap snapshots and an allocation timeline to find the interaction responsible.

Then I would inspect retaining paths, especially for detached DOM nodes or data from old views. I would follow those references to the owning component or service and check listeners, intervals, observers, subscriptions, pending requests, and caches. For a React effect, cleanup should match setup and run on unmount or dependency change. I would also cancel or ignore stale async work and bound caches where needed.

Finally, I would profile the same loop again. A stable post-GC baseline, no accumulating old views, and a passing user flow would show the fix worked. I would add a focused regression check for the lifecycle that caused it.
