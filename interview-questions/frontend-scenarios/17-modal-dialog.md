# Build an accessible modal dialog without `<dialog>`

Four parts, each built on the one before: the component, its ARIA roles, dismissal, then focus management.

## Part I: the component

### Key notes

- **Scope:** A reusable modal with a title, arbitrary body content and a close button, centered over a dimmed full-screen overlay. The native `<dialog>` element is not allowed.
- **Actions:**
  - Make it controlled with `open`, `onClose`, `title` and `children` props, and render nothing when closed.
  - Render through a React portal into `document.body`, so no ancestor can clip it or trap it in a stacking context.
  - Give the overlay `position: fixed; inset: 0` with a translucent background, and center the panel with flexbox.
  - Render the title as an `<h1>`, so the dialog forms its own document outline for screen readers.
- **Check:** The modal sits above ancestors that use `transform` or `overflow: hidden`.

### Talk track

I would settle the props first. The dialog is controlled: the parent owns `open`, and the dialog reports close attempts through `onClose`. That keeps it reusable and lets the parent decide what closing means.

Where it renders matters most. A modal inside its parent's DOM subtree can be clipped by `overflow: hidden` or trapped under a `transform` stacking context, so a portal to `document.body` is mandatory. The overlay is fixed to the viewport and centers the panel with flexbox. I would also use a real heading for the title, because assistive technology treats the dialog as its own context.

## Part II: add the ARIA roles

### Key notes

- **Scope:** Add the roles, states and properties from the ARIA Authoring Practices Guide, so assistive technology announces a modal dialog with a name and a description.
- **Actions:**
  - Set `role="dialog"` and `aria-modal="true"` on the panel, and keep every operable element inside it.
  - Point `aria-labelledby` at the visible title and `aria-describedby` at the body.
  - Generate the ids with `useId`, because several dialogs can share a page and ids cannot be hardcoded.
  - Split the component in two: an outer one that returns nothing when closed, and an inner one that holds the hooks, so hooks are never called conditionally.
- **Check:** axe is clean, and the dialog is announced with its title.

### Talk track

`aria-modal="true"` tells assistive technology that content outside the dialog is inert while it is open. That is why everything the user can operate has to live inside it. The accessible name comes from the visible title through `aria-labelledby`, which beats repeating the text in an `aria-label`.

Two details catch people. Ids must be unique per page, so each instance generates its own with `useId`. And React hooks cannot be called conditionally, so a component that returned early when closed would break the rules. A small wrapper that returns nothing when closed solves that. I would add that `aria-describedby` suits a short sentence; for rich content, the labelled title is usually enough.

## Part III: dismiss on click-outside and Escape

### Key notes

- **Scope:** Clicking the overlay or pressing Escape closes the dialog. The structure and styling of Part II are reused.
- **Actions:**
  - Add a document-level `keydown` listener that calls `onClose` when the key is Escape.
  - Add document-level `mousedown` and `touchstart` listeners, and close when the dialog does not contain the event target.
  - Extract both into reusable hooks, such as `useOnKeyDown` and `useOnClickOutside`, and remove the listeners on cleanup.
- **Check:** Both gestures close the dialog, the trigger click does not, and no listener remains after unmount.

### Talk track

The subtle bug here is timing. A `click` event fires after `mousedown` and `mouseup`, so the click that opened the dialog can bubble to the document after the new listener is attached and close it at once. `mousedown` completes before the dialog renders, so it is the right event.

I would use `Node.contains()` on the panel to tell inside from outside, and attach the listeners to the document with a cleanup function so they never outlive the component. One open question is worth raising: with stacked dialogs, every dialog hears Escape. A production version tracks the open dialogs and lets only the topmost close.

## Part IV: manage focus

### Key notes

- **Scope:** The remaining keyboard interactions: where focus goes when the dialog opens and closes, and a focus trap while it is open.
- **Actions:**
  - On open, focus the first tabbable element inside the dialog.
  - On close, return focus to the element that invoked the dialog. Save `document.activeElement` before moving focus.
  - On Tab and Shift+Tab, wrap from the last tabbable element to the first, and from the first to the last.
  - Query the tabbable elements on each keypress instead of caching them at mount, because the content can change.
- **Check:** A keyboard-only user can open the dialog, cycle inside it, close it, and land back on the trigger.

### Talk track

A focus trap is a `keydown` handler with three pieces of information: the tabbable elements, which one is active, and whether Shift is held. When the active element is the last one and Tab is pressed, I call `preventDefault()` and focus the first. Shift+Tab on the first does the reverse. Without `preventDefault()`, the browser follows DOM order and focus escapes to the page behind the overlay.

Two more points. The tabbable list should be queried on demand, because content such as a disabled button can change after mount. And the hook that remembers the trigger must run before the hook that moves focus into the dialog, or the trigger reference is already lost. For a modern alternative, the `inert` attribute on the background removes the need for a manual trap.
