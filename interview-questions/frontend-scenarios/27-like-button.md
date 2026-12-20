# Build a like button against a flaky API

## Key notes

- **Situation:** A Like button backed by an API that fails half the time. It has default, hovered, loading and liked looks, and a failure must show the API's message.
- **Task:** Model the states around a pending request, and never leave the button in the wrong one.
- **Actions:**
  - Track three values: `liked`, `isPending` and an error message.
  - Disable the button while pending, so a double-click cannot start two requests.
  - Check `response.ok` before parsing. A 403 is a valid response, not a thrown error.
  - Clear the pending flag in `finally`, so it resets on both paths.
  - On failure, restore the previous state and show the message. Clear it on the next attempt.
- **Result:** Two rapid clicks send one request, a forced failure returns the button to its prior state with the error shown, and the error is announced.

## Talk track

The focus of this question is state around a pending request. I would write the states out first, idle, pending, liked and error, and make sure every path leaves the button in a legal one.

Two habits matter. Disable the control while a request is in flight, and clear the pending flag in `finally`. And `fetch` only rejects on a network failure. A 403 resolves, so `response.ok` has to be checked before reading the body.

I would also raise optimistic updates. Liking instantly feels better, but it must be rolled back on failure, and with a flaky API that means the user watches the button flip back. Waiting for the server is the safer default, and the right choice depends on how reliable the endpoint is.
