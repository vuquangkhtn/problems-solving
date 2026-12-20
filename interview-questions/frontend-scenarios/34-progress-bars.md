# Animate a queue of progress bars

Five parts, each built on the one before: one bar, bars that fill on their own, then sequencing, bounded concurrency, and pause and resume.

## Part I: progress bar component

### Key notes

- **Scope:** A `ProgressBar` whose fill is proportional to a value from zero to one hundred, with the percentage centered in the fill.
- **Actions:**
  - Clamp the value with `Math.min(Math.max(value, 0), 100)` before using it.
  - Set the fill's width as an inline percentage.
  - Hide the label when the fill is too small to hold it.
  - Add `role="progressbar"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`.
  - Round the track's corners with `overflow: hidden`, so the fill does not stick out.
- **Check:** Zero, one hundred and out-of-range values all render without breaking the layout.

### Talk track

The first thing to settle with the interviewer is the prop API: a bare number, a `value` with a `max`, or a label. I would start with a single value and a label.

Boundary values are the test here. Out-of-range numbers must not overflow the track, and a very small value has no room for its label. For accessibility, the progressbar role needs all three values, because a screen reader reads the number, not the bar.

## Part II: fill when added

### Key notes

- **Scope:** An Add button appends a bar, and each bar fills smoothly over about two seconds as soon as it appears.
- **Actions:**
  - Keep only a count of bars in state. The bars do not interact.
  - Flip a per-bar flag in an effect after the first render, so the filled class is applied after the first paint.
  - Animate `transform: scaleX()` from zero to one, with `transform-origin: left`.
- **Check:** Every new bar starts filling immediately and only once.

### Talk track

A transition needs two states: one that is painted first, and one applied afterwards. If the bar mounts with its final width, nothing animates. So the bar renders empty, and an effect flips a class on the next commit.

I would animate a transform rather than `width`. Transforms are composited on the GPU and skip layout, and `transform-origin: left` anchors the fill so it grows to the right instead of from the center.

## Part III: one at a time

### Key notes

- **Scope:** Added bars now fill in order. The second starts only after the first is full.
- **Actions:**
  - Keep a count of completed bars in state.
  - A bar may start only when its index is not greater than that count.
  - Report completion from `onTransitionEnd` on the fill, which increments the count.
- **Check:** The second bar waits for the first, and a bar added after all are full starts at once.

### Talk track

The state shrinks to one number: how many bars have finished. Each bar decides from its own index whether it is allowed to start.

The source's best idea is detecting completion from the real CSS transition instead of a timer. The animation owns the timing, so the next bar starts exactly when the previous one ends. I would add the known weakness of `transitionend`: it does not fire if the transition is cancelled or never runs, so a guard is wise.

## Part IV: up to three at once

### Key notes

- **Scope:** Bars fill in parallel, at most three at a time. The fourth waits for the first to finish.
- **Actions:**
  - Extract a `CONCURRENCY_LIMIT` constant.
  - Change the gate so that a bar starts when its index is below the completed count plus the limit.
  - Leave everything else as it is.
- **Check:** No more than three bars are ever filling at once.

### Talk track

This is a one-line change, and that is the lesson. The gate changes from a strict comparison to a comparison against the completed count plus a limit, which turns a sequential queue into one with bounded concurrency.

It is the same idea as a semaphore: a counter decides how many jobs may run, and each completion frees a slot. I would point out the off-by-one between the two gates, since it is easy to get wrong and quick to test.

## Part V: start, pause and reset

### Key notes

- **Scope:** One empty bar to start, three filling at once, plus Start/Pause, Add and Reset buttons.
- **Actions:**
  - Replace the counters with an array of per-bar progress values, because a CSS transition cannot pause.
  - Run a ten-millisecond interval that adds half a percent to the first three unfinished bars.
  - Use the updater form of `setState`, so the callback always sees the latest progress.
  - Copy the array before changing an entry.
  - Clear the interval on pause, on reset and on unmount.
- **Check:** Pause freezes every bar, Add works mid-run, and Reset returns to one empty bar with no timer left running.

### Talk track

Pause is what forces the change of approach. A CSS transition is fire-and-forget. To stop it midway and resume, the progress has to live in state and move in small steps.

The interval callback is the classic stale closure trap. It captures the progress from the render in which it was created, so the updater form of `setState` is required. I would also mention frame budgets: an interval below sixteen milliseconds keeps a sixty-frames-per-second feel, and `requestAnimationFrame` is the more precise tool.
