# Your website has slow loading times for users across different countries. How would you improve global performance?

## Key notes

- **Situation:** Page loads are slow in some countries.
- **Task:** Identify the delays and improve regional user experience.
- **Actions:**
  - Segment real-user LCP, INP, and TTFB by country and device. Use regional tests and waterfalls to distinguish network, origin, and browser delays.
  - Put hashed static assets on a CDN with long-lived caching; check cache hit rates, compression, images, and fonts. Cache dynamic responses according to freshness and privacy needs.
  - Fix server or database work if TTFB dominates. Reduce JavaScript if rendering dominates. Consider regional hosting against cost and consistency complexity.
  - Release incrementally and compare regional metrics and error rates.
- **Result:** Aim for faster loads in affected regions without stale or incorrect content; quantify improvement only after measurement.

## Talk track

I would start with real-user metrics by country and device, then reproduce slow cases using regional tests and waterfalls. LCP, INP, and TTFB help me tell whether the problem is network distance, origin work, downloads, or rendering.

I would serve hashed static assets through a CDN, set suitable cache headers, and shrink images, fonts, and JavaScript. I would verify cache hit rates, since a CDN cannot help much if every request reaches the origin. If TTFB is still high, I would inspect server and database work before considering regional infrastructure. If browser work dominates, I would split JavaScript and prioritize critical content. I would weigh regional hosting against its cost and consistency needs, and avoid caching private or rapidly changing data as public content.

I would roll out changes in stages and compare field metrics and errors in affected countries. Success means faster loads there without freshness or correctness problems.
