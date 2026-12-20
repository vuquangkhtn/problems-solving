# Build a file explorer tree view

Three parts, each built on the one before: the tree, its ARIA tree view semantics, then a flat version ready for virtualization.

## Part I: the component

### Key notes

- **Scope:** Render an array of nested file objects as a tree, with names, indentation and expand or collapse on click. Directories come before files, each group in alphabetical order.
- **Actions:**
  - Split it into recursive components: the explorer, a list that sorts its entries, and a row that holds its own `expanded` state.
  - Partition the entries into directories and files, sort each with `localeCompare`, and render directories first.
  - Nest `<ul>` and `<li>` so that indentation follows the DOM, and render each row as a button so it works by keyboard.
  - Let empty directories toggle like any other. Files are not interactive.
- **Check:** Folders expand and collapse by mouse and keyboard, and the sort order holds at every level.

### Talk track

I would start from the data shape: a node has a name, a kind and optional children. Recursion follows from it, and each row renders its children when it is expanded.

State placement is the design question. Expanded state can live in each row or be lifted and keyed by id. Local state is simpler and enough when nothing outside the tree needs to know what is open. Lifted state is needed for features such as expand-all or restoring a path. I would use ids as keys, since names repeat across folders.

## Part II: add the tree view ARIA

### Key notes

- **Scope:** Add the ARIA tree view roles, states and properties.
- **Actions:**
  - Set `role="tree"` on the container and give it an accessible name with `aria-label` or `aria-labelledby`.
  - Set `role="treeitem"` on every node and wrap a parent's children in `role="group"`.
  - Set `aria-expanded` on parents only. End nodes leave it out.
  - Set `aria-level`, `aria-setsize` and `aria-posinset` on every item, computed from the sibling list rather than the node.
- **Check:** The values are correct at each depth, and axe is clean.

### Talk track

It helps to sort the attributes: roles say what an element is, states such as `aria-expanded` can change, and properties such as `aria-level` describe structure. A tree needs all three.

Two mistakes are common. Adding `aria-expanded` to a file tells assistive technology that it can be expanded. And `aria-setsize` and `aria-posinset` describe an item's position among its siblings, so the parent has to pass them down. Because file names repeat, the label for the tree should come from a generated id rather than a name.

## Part III: flatten it into one list

### Key notes

- **Scope:** Keep the same appearance while rendering one flat `<ul>` instead of nested lists.
- **Actions:**
  - Let the row and list components return fragments, so every item becomes a direct child of the single list.
  - Compute the indentation from a `level` prop, for example `paddingLeft: (level - 1) * 16`.
  - Hide the list bullets, which sit at the left edge of the flat list.
- **Check:** The flat version looks and behaves exactly like the nested one.

### Talk track

A flat list is easier for the browser to traverse and for code to query. Collapsing a folder means hiding its descendants. In a nested structure they disappear with their parent, while in a flat one they have to be selected and removed by level.

The real reason to flatten is scale. Virtualization needs a single scrollable list of rows, which is how large editors render trees. I would present this part as preparing for virtualization, and note that nested markup makes it hard or impossible.
