# How would you build frontend monitoring to track errors, performance metrics, and user-impacting issues?

## Key notes

- **Situation:** A frontend can fail or feel slow while servers appear healthy.
- **Task:** Detect user impact and provide enough context to fix it.
- **Actions:**
  - Capture render failures with React error boundaries, plus uncaught browser errors and unhandled promise rejections. Group duplicates; attach release, route, browser, and stack trace.
  - Collect real user Core Web Vitals and key interaction timings. Segment by device, browser, region, and release.
  - Track critical journey completion and failure; alert on sustained user impact.
  - Scrub personal data, sample high-volume events, and limit monitoring overhead.
  - Trigger controlled errors and slow interactions to verify reports, dashboards, and alerts.
- **Result:** Aim for faster detection and diagnosis; evaluate with actual incident data.

## Talk track

I would start with critical user flows and define what failure looks like. I would capture render failures with React error boundaries, and uncaught errors and unhandled promise rejections at the browser level. Reports would include the route, release, browser, and stack trace, with duplicate events grouped and personal data removed.

I would collect real user Core Web Vitals and timings for key interactions. I would segment them by device, browser, region, and release, since averages can hide a problem affecting one group. I would track flow completion too, because failures do not always throw errors.

I would alert on sustained changes in those user-facing signals. Then I would trigger a controlled error and slow interaction to confirm the data arrives and the alert identifies the affected flow and release. I would tune sampling and thresholds from observed noise and incidents.
