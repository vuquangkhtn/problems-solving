# A CSS animation performs poorly on mobile. How would you profile, debug, and optimize it?

## Key notes

- **Situation:** An animation stutters on a mobile device.
- **Task:** Find the costly work and make the motion smooth and usable.
- **Actions:**
  - Reproduce it on an affected real device. Record frame timing and dropped frames in the browser Performance panel.
  - Inspect JavaScript, layout, paint, and compositing costs. Check whether the property changes geometry, repaints a large area, or creates many layers.
  - Simplify the effect. Where possible, animate `transform` or `opacity` instead of layout or paint-heavy properties. Limit the animated area; use `will-change` sparingly because layers consume memory.
  - Honor `prefers-reduced-motion`. Repeat the recording and check smoothness, responsiveness, and memory.
- **Result:** Compare before and after recordings before claiming an improvement.

## Talk track

I would reproduce the stutter on the affected phone, since a desktop simulation may miss mobile limits. I would record the animation in the browser's Performance panel and compare frame timing with main-thread activity. That helps identify JavaScript, layout, painting, or compositing costs.

I would inspect the animated property and updated area. If it triggers layout each frame, I would see whether `transform` gives the same effect. If painting is expensive, I would simplify the effect or shrink the repainted area. I might use `will-change` briefly, but would check layer count and memory.

I would provide a reduced-motion option. Then I would replay the animation on the phone and compare frame timing, responsiveness, visual quality, and memory with the baseline. I would only claim success if those checks showed an improvement.
