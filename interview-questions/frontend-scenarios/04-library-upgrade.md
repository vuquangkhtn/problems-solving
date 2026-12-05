# A third-party library breaks after an upgrade. How would you debug, manage compatibility, and prevent regressions?

## Key notes

- **Situation:** A frontend feature fails after a third-party library upgrade.
- **Task:** Limit user impact, find which change caused the failure, and prevent the same regression.
- **Actions:**
  - Reproduce the failure with the committed lockfile and a production build; compare it with the last working version and reduce it to the smallest failing flow.
  - Check the library's release notes and migration guide, the lockfile diff, changed APIs, peer dependencies, bundling format, and supported browsers. Verify the suspected cause with a targeted change.
  - If users are affected, restore the known working version or disable the affected feature while fixing the integration. Migrate call sites or use an adapter when the dependency is spread across the app.
  - Add a regression test at the boundary that failed, run the relevant browser and integration checks, and monitor the release.
- **Result:** Mitigation should limit user impact; the repaired flow should work after the fix. A focused test should catch the same incompatibility on a future upgrade.

## Talk track

I would reproduce the failure with the committed lockfile in a production build and compare it with the last working version. I would narrow down the failing flow, inspect the error and lockfile diff, and check the library's release notes and migration guide. I would look for API changes, peer dependency mismatches, or changes in how the package is bundled, then test my suspected cause with a small change.

If users are affected, I would first restore the known working version or disable the broken feature. Once the cause is clear, I would update the integration and use an adapter if many parts of the app depend on that library. I would add a test for the behavior that broke, run the relevant browser and integration checks, and monitor the release. That way I can verify the fix now and catch the same problem during the next upgrade.
