# How would you implement an A/B testing system that safely rolls out experiments and tracks results?

## Key notes

- **Situation:** A product team wants to compare a new experience with the current one without exposing everyone at once.
- **Task:** Assign users consistently, measure a valid comparison, and limit the impact of a bad variant.
- **Actions:**
  - Predefine the hypothesis, eligible audience, primary metric, guardrails, and stopping criteria.
  - Roll out through a feature flag with a kill switch. Use a stable identifier and experiment-specific hash for consistent, unbiased assignment.
  - Resolve the variant before first render, including on the server for server-rendered pages, to prevent flicker and hydration mismatch.
  - Log exposure when the variant is actually encountered; tag outcome events without sending personal data.
  - Test both paths, allocation, and event delivery. Monitor guardrails during gradual rollout; check imbalance and missing data before analysis.
- **Result:** Aim for a reliable comparison and quick rollback; report impact only after validating the data.

## Talk track

I would agree on the hypothesis, eligible audience, primary metric, guardrails, and stopping criteria before launch.

I would use a stable identifier and an experiment-specific hash so assignment remains consistent and independent of outcomes. I would resolve the variant before the first render, especially with server rendering, so users do not see the page switch variants.

I would log exposure when someone actually encounters the variant, then tag outcome events without including personal data. I would test both paths and verify event delivery, release to a small audience, and watch guardrails with a kill switch ready. Before interpreting results, I would check for uneven assignment and missing events.
