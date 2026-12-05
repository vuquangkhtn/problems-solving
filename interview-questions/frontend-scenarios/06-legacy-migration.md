# You need to modernize a legacy frontend application. How would you plan the migration without disrupting existing functionality?

## Key notes

- **Situation:** Users still depend on a legacy frontend that needs modernization.
- **Task:** Modernize incrementally while keeping critical user flows working.
- **Actions:**
  - Inventory routes, dependencies, integrations, supported browsers, and critical journeys; record baseline errors and performance.
  - Add tests around existing behavior, API contracts, and critical end-to-end flows before replacing them.
  - Define how old and new code share routing, authentication, API contracts, and state. Prove the boundary with one low-risk feature.
  - Migrate one feature at a time behind a flag or route switch, keeping API changes compatible while both versions run.
  - Release to a small audience, compare errors, performance, and user feedback with the baseline, and keep a tested rollback path. Remove old code after validation.
- **Result:** Each migrated feature should pass the existing behavior checks and release gates before wider rollout; actual impact would be measured against the baseline.

## Talk track

I would start by mapping critical user journeys, routes, integrations, and browser requirements. I would record baseline errors and performance, including behavior users rely on that may not be documented, then put tests around those flows.

Next, I would define how the old and new code coexist for routing, authentication, APIs, and state. I would use a low-risk feature to prove that boundary, then migrate one feature at a time. While both versions run, I would keep their API contracts compatible and make state ownership clear.

I would release each feature behind a flag or route switch to a small audience. I would compare errors, performance, and feedback with the baseline, then expand if the checks pass. I would test the rollback path before rollout, use it if the feature causes problems, and remove the old code only after the new path is validated.
