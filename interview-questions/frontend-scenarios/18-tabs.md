# Build accessible tabs

Three parts, each built on the one before: the component, its ARIA roles, then keyboard interactions.

## Part I: the component

### Key notes

- **Scope:** A tabs component that shows one panel at a time. Clicking a tab makes it active with a visible active state.
- **Actions:**
  - Keep one piece of state, the active tab, with a `defaultValue` prop that falls back to the first item.
  - Take `items` of `{ value, label, panel }` and render a button and a panel for each.
  - Hide inactive panels with the `hidden` attribute instead of unmounting them, so their state survives.
  - Give tabs `type="button"` so they never submit a surrounding form.
- **Check:** Only the active panel's content shows, and two instances on one page stay independent.

### Talk track

Before writing code I would ask whether the interviewer wants a controlled or an uncontrolled component. If the parent must set the active tab, I would add `value` and `onChange`. Otherwise the component owns its state and takes a `defaultValue`.

The design choice worth stating is `hidden` versus unmounting. Conditional rendering throws away a panel's state and inputs each time the user switches, while `hidden` keeps the panel in the DOM and only removes it from display. I would start with `hidden` and mount lazily only if a panel is expensive.

## Part II: add the ARIA roles

### Key notes

- **Scope:** Add the roles, states and properties of the ARIA tabs pattern.
- **Actions:**
  - Set `role="tablist"` on the container, `role="tab"` on each tab and `role="tabpanel"` on each panel.
  - Set `aria-selected="true"` on the active tab only.
  - Point `aria-controls` from each tab at its panel, and `aria-labelledby` from each panel back at its tab.
  - Build the ids with `useId`, because tab values are not unique across instances.
- **Check:** axe is clean, and each panel is announced with its tab's label.

### Talk track

The roles tell assistive technology what the structure is, and the properties wire the pieces together. `aria-controls` runs from tab to panel and `aria-labelledby` runs back, so the panel is named after its tab without repeating text.

Ids are the practical trap. Tab values come from the caller and can repeat across instances, so each instance needs a unique prefix. `useId` provides one that also works with server rendering. I would run axe at this point to confirm the wiring.

## Part III: add keyboard interactions

### Key notes

- **Scope:** The keyboard interactions of the tabs pattern, with tabs that activate automatically on focus.
- **Actions:**
  - Let Tab move focus into the list onto the active tab and out of it to the panel. Give the panel `tabIndex={0}`.
  - Move focus with the Left and Right arrow keys, wrapping at both ends.
  - Jump to the first or last tab with Home and End.
  - Apply a roving tabindex: only the active tab has `tabIndex={0}`, and the others get `-1` and are reached with the arrow keys.
- **Check:** Arrows cycle through the tabs, the panel updates as focus moves, and Tab leaves the list cleanly.

### Talk track

The standard pattern is a roving tabindex. If every tab were in the page tab order, keyboard users would stop at each one before reaching the content. With a roving tabindex they make one stop in the list, move with the arrows, and continue with Tab.

Two implementation notes. The handler belongs on `keydown`, because `keypress` does not fire for arrows and is deprecated. And `event.code` names the physical key while `event.key` respects the keyboard layout. For arrows either works, but the difference is worth knowing. These tabs activate on focus, which suits fast panels. Slow ones should activate on Enter or Space instead.
