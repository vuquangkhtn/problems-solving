# Build a transfer list with select-all

Two parts, the second built on the first: the two-column transfer list, then bulk selection and adding new items.

## Part I: the component

### Key notes

- **Scope:** Two lists of items with checkboxes. Double-arrow buttons move everything, single-arrow buttons move only the checked items, and moved items keep their checked state.
- **Actions:**
  - Hold each column as a `Map` from label to checked state. Updates, inserts and removals are O(1), and insertion order is kept.
  - Write one transfer function used in both directions, merging with `new Map([...destination, ...moved])`.
  - Derive the disabled state of each button from the selection and the list size.
  - Pair each checkbox with its label through `useId`, and label the icon-only arrow buttons.
- **Check:** Items move by keyboard alone, arrive at the bottom of the target list and keep their checked state.

### Talk track

The trickiest part is choosing the data structure. An array makes every check and removal a search. A keyed `Map` makes them constant time and, because JavaScript `Map`s keep insertion order, the order of items is preserved for free.

I would reuse the same transfer function for both directions and let the disabled states fall out of the data instead of being tracked separately. Since both lists look the same, one list component serves both columns.

## Part II: select-all and new items

### Key notes

- **Scope:** Add a header checkbox per column that selects or clears every item, and an input at the top of each list for new items.
- **Actions:**
  - Derive the header state as none, some or all selected from the column's `Map`.
  - Set the checkbox's `indeterminate` property through a ref. There is no HTML attribute for it.
  - Move only the selected items, and disable the button when nothing is selected.
  - Wrap each add-item input in a `<form>`, trim the value, and ignore empty submissions.
- **Check:** The header shows unchecked, indeterminate and checked correctly, and Enter adds an item.

### Talk track

A checkbox has three visual states, and the third one, indeterminate, can only be set through the DOM property. That makes it a job for a ref and an effect.

Adding items is a small form. Wrapping the input in a `<form>` gives Enter-key submission and a label for free, which a bare input with a key handler does not. I would trim the value and keep the input focused after adding, so several items can be added in a row.
