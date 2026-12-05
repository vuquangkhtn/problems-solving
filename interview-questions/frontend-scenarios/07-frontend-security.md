# How would you protect sensitive information and prevent common security vulnerabilities in frontend applications?

## Key notes

- **Situation:** A frontend handles untrusted content and authenticated requests, while users can inspect everything delivered to the browser.
- **Task:** Limit sensitive data exposure and common web attacks, with access control enforced by the server.
- **Actions:**
  - Keep secrets out of bundles and public environment variables. Return only necessary data; keep tokens and personal data out of URLs and telemetry.
  - Render untrusted text through React's normal escaping. Avoid unsafe HTML and DOM sinks, sanitize rich HTML when needed, and use a restrictive Content Security Policy as another layer.
  - Use HTTPS and appropriately configured `Secure`, `HttpOnly`, and `SameSite` cookies. For cookie-authenticated state changes, add CSRF protection such as a token or origin check.
  - Have the server authenticate, authorize each protected request, and validate input. Treat hidden controls and client-side route guards as usability features, not access control.
  - Review dependency advisories. Test XSS payloads, forged state-changing requests, and cross-user data access; inspect response headers, cookies, and built assets.
- **Result:** The checks should show that unauthorized requests and representative XSS and CSRF attempts are blocked, and that public assets contain no secrets.

## Talk track

"I would start from the rule that anything sent to the browser is visible to the user. Secrets stay on the server, and API responses return only the data the page needs. I would render untrusted text normally in React, avoid unsafe HTML and DOM APIs, and sanitize rich content when it is required. A restrictive CSP gives another layer of protection. For sessions, I would use HTTPS and properly configured Secure, HttpOnly, and SameSite cookies, plus CSRF protection for cookie-authenticated changes. The server must validate input and authorize every protected request; hiding a button or guarding a route in React is only a UI choice. I would check dependencies, then try representative XSS and CSRF attacks, attempt to access another user's data, and inspect headers and built assets to verify the controls."
