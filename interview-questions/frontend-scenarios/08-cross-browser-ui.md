# A UI behaves differently across browsers and devices. How would you identify the root cause and fix it?

## Key notes

- **Situation:** A UI differs across browsers or devices.
- **Task:** Isolate and fix the cause without regressions.
- **Actions:**
  - Record the affected browser and version, operating system, device, viewport, input method, and steps. Compare with a working environment and capture screenshots, console errors, and network failures.
  - Reproduce the issue in the affected browser, ideally on a real device. Inspect computed styles, layout, media queries, viewport settings, and JavaScript behavior; reduce it to the smallest failing component.
  - Check browser defaults, fonts, touch events, API support, and timing. Fix the underlying assumption with standards-based behavior, feature detection, or a usable fallback.
  - Add a focused regression test where practical, then verify the fix across the supported browser and device matrix and relevant input methods.
- **Result:** The affected flow works in the supported environments, with no regression in the working ones.

## Talk track

I would first make the bug repeatable. I would record the browser and version, operating system, device, viewport, input method, and steps, then compare with a setup where it works. Screenshots show visual differences; console and network logs help with failed interactions.

I would inspect the affected browser directly, preferably on a real device. I would check computed styles, layout boxes, media queries, viewport settings, and JavaScript behavior. Then I would narrow the issue to a small component to distinguish CSS or font differences from input handling, API support, or timing.

I would fix the underlying assumption using standards-based behavior. For a feature with limited support, I would use feature detection and a usable fallback. Where practical, I would add a focused regression test, then check the supported browser and device matrix, including narrow screens and keyboard or touch input. I would also recheck the environment where it already worked.
