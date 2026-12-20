# Build a nested checkbox tree

## Key notes

- **Situation:** A tree of checkboxes, such as a category list. A parent is checked when all of its children are, indeterminate when some are, and unchecked when none are.
- **Task:** Keep parent, child and descendant states consistent in both directions.
- **Actions:**
  - Lift the state to the root, and address each node by its path of sibling indices.
  - Set every descendant to the same value when a parent is toggled.
  - After a change, resolve ancestors bottom-up. Each parent only looks at its direct children.
  - Set `indeterminate` through a ref, because it is a DOM property with no HTML attribute.
  - Pair each label with its input through `useId`.
- **Result:** A change on a deeply nested child updates every ancestor, the Space key toggles normally, and axe is clean.

## Talk track

State flows in two directions. Downward is simple: a parent's value is copied to all of its descendants. Upward, each ancestor only needs to look at its direct children, which keeps the update proportional to the path that changed.

The `indeterminate` state is the part people forget. It is not an HTML attribute, so it has to be set on the DOM node in an effect, and while it is set it overrides the visual checked state. Clicking an indeterminate box should check it, so the checked value is forced off in that state.

One refinement worth mentioning is avoiding a full deep clone on every click. A structural update that copies only the nodes along the changed path keeps the rest of the tree shared between renders.
