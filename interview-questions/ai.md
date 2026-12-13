# AI

### What is the difference between vibe coding and AI-assisted coding?

- **AI-assisted coding:** The engineer stays in charge. AI drafts the code; the engineer sets the requirements, reads the diff, verifies, and owns the result.
- **Vibe coding:** The engineer prompts, accepts everything, and judges only by whether it seems to work.
- Andrej Karpathy coined the term in February 2025 for throwaway weekend projects, where you "fully give in to the vibes, embrace exponentials, and forget that the code even exists".

| Aspect | AI-assisted coding | Vibe coding |
| --- | --- | --- |
| Who designs | The engineer chooses the approach; AI fills in the details | AI chooses the structure; the engineer reacts to its output |
| Input | Precise context: requirements, constraints, codebase conventions | A vague prompt such as "make it work" |
| Verification | Read the diff; run tests, types, and lint; get a review | "It runs" or "It looks right" |
| Understanding | Can explain every line and its trade-offs | Cannot explain or change it without the AI |
| Pace | Small changes, each one validated | Long generations, accepted in bulk |
| Result | Production-ready and maintainable | Works on the happy path; hidden bugs and security risk |
| Accountability | Owns what they merge | "The AI wrote it" |
| Good fit | Product code and anything that must be maintained | Throwaway prototypes and personal one-off tools |

- **One-line answer:** The difference is not whether AI wrote the code. It is whether the human still understands, verifies, and owns it.

### How do you detect and avoid vibe coding in a team?

**Detect it**

- **The diff is bigger than the task:** unrelated reformatting, new helpers that duplicate existing utilities, unused code, or dependencies nobody asked for.
- **The code does not fit the codebase:** `try/catch` blocks that swallow errors, over-abstraction, comments that restate the code, or calls to APIs that do not exist.
- **The tests are weak:** none for the new behavior, assertions that cannot fail, or tests written to pass instead of to catch bugs.
- **The author cannot explain it:** in review, they cannot answer "Why this approach?" or "What happens if this call fails?" without asking the AI.
- **The history shows churn:** commits named "fix" and "fix again", or many review rounds with the same kind of comment.
- **The outcomes get worse:** more bugs, hotfixes, and reverts, and code that nobody dares to touch.

**Avoid it**

- **Agree on the norm:** AI use is welcome, but the author owns every merged line as if they typed it. "The AI wrote it" is not an excuse.
- **Plan before prompting:** settle the approach in the issue or a short design note first, so AI implements the plan instead of deciding it.
- **Give the AI context:** point it at the existing utilities, conventions, and file layout so it reuses instead of reinventing.
- **Work in small steps:** one small change at a time. Read the diff and run the tests before moving on; rewrite what you cannot explain.
- **Keep human review:** at least one person reviews every PR. An AI reviewer can assist, but it does not replace that approval.
- **Strengthen the safety net:** strict types, lint, meaningful tests, and secret and dependency scanning in CI catch weak output automatically.
- **Protect data:** never paste secrets or restricted code into an unapproved AI tool.
- **Measure outcomes, not volume:** track defects, reverts, and rework per team. Rewarding lines of code pushes people toward vibe coding.

### What lets us know whether a PR created by AI is efficient or not?

- **Principle:** Judge an AI-authored PR by the same bar as a human one. Who typed the code does not change what "good" means.
- **"Efficient" has two sides:** the code must be good, and the AI must have saved effort end to end, review and rework included.

| Signal | Efficient | Not efficient |
| --- | --- | --- |
| Size | Diff proportional to the task; no unrelated changes | Huge diff for a small task; refactors nobody asked for |
| Verification | Tests cover the behavior and edge cases; CI passes; the description says what was checked | Missing or happy-path-only tests; "Works on my machine" |
| Design | Follows codebase patterns; the simplest design that works | Over-engineered, duplicates existing utilities, invents APIs |
| Review cost | One or two rounds; the author answers "why" without the AI | Review takes longer than writing it would; the same comments keep coming back |
| Net time | Less total human time than a comparable task without AI | Fast first draft, but fixing, reviewing, and rework eat the saving |
| After merge | No related bugs, rollbacks, or hotfixes; the next change is easy | Reverts, escaped defects, security findings, code nobody wants to touch |

- **How to measure:** Label AI-assisted PRs and compare them with a baseline on PR size, review rounds, time-to-merge, code churn, and change failure rate. Track it per team, not to rank individuals.
- **Evidence worth citing:** METR's 2025 trial found experienced developers were 19% slower with AI tools while believing they were faster, so measure the outcome instead of trusting how fast it feels.
