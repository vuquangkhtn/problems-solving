# A critical feature starts failing during peak traffic. What immediate steps would you take to mitigate the impact?

## Key notes

- **Situation:** A critical flow fails during peak traffic.
- **Task:** Restore service quickly and limit user impact.
- **Actions:**
  - Declare the incident, alert the relevant on-call owners, and identify the affected users, routes, and steps in the critical flow.
  - Check flow success, client errors, API responses, latency, and recent releases to separate a frontend regression from a service or capacity issue.
  - Pause the rollout; roll back a suspect release, disable an optional feature, or use a safe fallback. Verify each mitigation against flow success and error rates.
  - Coordinate with backend and infrastructure owners on capacity, queues, and rate limits; avoid client retries that amplify peak load.
  - Give regular impact and recovery updates. After stabilization, document the cause and targeted prevention work.
- **Result:** The goal is a restored flow and falling user-facing errors; measure actual impact afterward.

## Talk track

I would declare an incident, alert the relevant on-call owners, and establish which users and steps in the critical flow are affected. I would check flow success, client errors, API responses, latency, and recent releases to see whether this is a frontend regression or a service under pressure. I would try to reproduce the failure, but I would start mitigation before the root cause is fully known.

I would pause the rollout. If a recent release is suspect, I would roll it back; if an optional feature adds pressure, I would disable it or use a safe fallback. After each action, I would check flow success and error rates. I would coordinate with backend and infrastructure owners on capacity, queues, and rate limits, and avoid client retries that worsen the peak load.

I would keep stakeholders informed of impact, actions, and the next update. Once stable, I would review the timeline, find the cause, and add targeted monitoring, tests, or capacity controls. I would describe the outcome using measured incident data.
