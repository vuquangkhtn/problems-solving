# Build a "load more" feed on a two-level API

## Key notes

- **Situation:** A job board on an API that only lists job ids. Each job's details need a second request. Six jobs load first, and each "Load more" adds six more.
- **Task:** Compose the two request levels without over-fetching, and handle responses that arrive late or out of order.
- **Actions:**
  - Fetch the id list once and keep it. Slice out the ids for the current page.
  - Fetch the page's details in parallel with `Promise.all`, and append them to the jobs already shown.
  - Hide the button when no ids remain, and disable it while loading.
  - Key the effect on the page number. Keep a mounted flag and ignore responses that arrive after unmount.
  - Go beyond the source: add error and retry states, and ignore a response when a newer page has already won.
- **Result:** The network panel shows requests only for the jobs being shown, and unmounting mid-request causes no warnings.

## Talk track

I would start by reading the API's shape. One request returns ids, and each id needs its own request for details. So the plan is to fetch the list once, keep it, and fetch details only for the jobs about to be shown.

The effect is keyed on the page number rather than triggered by the click handler. That keeps rendering in sync with state and extends naturally to infinite scroll, where a scroll observer increments the same page.

The source leaves out failure handling, so I would name it: a failed page keeps the previous jobs and offers a retry. Two more cases are worth raising. Responses can arrive after unmount, which a mounted flag or an abort controller guards against. And React Strict Mode runs effects twice in development, so the effect has to be safe to repeat.
