# Build a data table with pagination, sorting and filters, then make it generic

Four parts, each built on the one before: pagination, sorting, a generic component, then per-column filters.

## Part I: pagination

### Key notes

- **Scope:** A users table with previous and next controls, the current page out of the total, and a selector for rows per page.
- **Actions:**
  - Keep only `page` and `pageSize` in state. The data is static, so it stays out of state.
  - Derive the rows with `slice((page - 1) * pageSize, page * pageSize)` and the total pages with `Math.ceil(users.length / pageSize)`.
  - Reset the page to the first when the page size changes.
  - Disable Previous on the first page and Next on the last, and label the page-size select.
- **Check:** The first and last pages render correctly, and changing the page size from a late page does not show an empty table.

### Talk track

Pagination is a lesson in keeping state small. The page number and the page size are state. The visible rows and the total pages are derived from them on every render, so they can never disagree.

The bug interviewers look for is the page size change. If the user is on page ten and the size doubles, page ten may no longer exist, and the table shows nothing. Resetting the page in the same handler fixes it.

## Part II: add sorting

### Key notes

- **Scope:** Click a column header to sort by it in ascending order. Click it again to toggle the direction.
- **Actions:**
  - Add `sortField` and `sortDirection` state. Two values read more clearly than one encoded string.
  - Sort before paginating, on a copy of the data, so the source array is untouched.
  - Compare numbers by subtraction and strings with `localeCompare`, never with `<` and `>`.
  - Sort a new column ascending first, and reset the page to the first.
  - Put a `<button>` inside each `<th>`, so the header works by keyboard.
- **Check:** The direction toggles per column, and every page shows rows in the chosen order.

### Talk track

Sorting has to happen before pagination. Otherwise each page is sorted on its own, and the order breaks across pages.

Comparators depend on the data type. Numbers compare by subtraction, while strings need `localeCompare` for accents and locale rules. I would define the comparator per column rather than branching inside one function, which sets up the generic version next.

## Part III: make it generic

### Key notes

- **Scope:** Turn the table into a data-agnostic `DataTable` component driven by props, proven by rendering a second dataset.
- **Actions:**
  - Make it generic: `DataTable<T>` takes `data` and a `columns` config.
  - Let each column define `label`, `key`, `renderCell(row)` and `comparator(a, b, direction)`.
  - Remove every user-specific function. Sorting and paging look up the comparator by column.
  - Keep the same appearance and behavior for a second dataset, such as a list of houses.
- **Check:** Both datasets paginate and sort through the same component.

### Talk track

The coupling to remove is anything that knows about users: the sort function, the pagination call and the hard-coded cells. A column config replaces all three with first-class functions, which are functions passed around as values.

I would validate the design with a second dataset, because a component that only works for one shape is not generic. For a production table I would reach for a library such as TanStack Table, which covers column ordering, grouping and server-side modes. The point here is to show that I understand what such a library has to solve.

## Part IV: add per-column filters

### Key notes

- **Scope:** Optional filters inside header cells: a case-insensitive text search for strings and a min/max range for numbers.
- **Actions:**
  - Add `filterType` to the column definition: `string`, `range` or none.
  - Keep a `filters` object keyed by column. A row survives only if it passes every active filter.
  - Ignore filters that are empty or invalid.
  - Extend the pipeline to filter, then sort, then paginate, and reset the page when a filter changes.
- **Check:** Filters combine, invalid input is ignored, and both datasets still work.

### Talk track

Order matters again: filtering comes first, then sorting, then paging. The state is one object keyed by column, which turns "every active filter must pass" into a single `every()` over its entries.

The design question is how much flexibility to give a column. A simple `filterType` keeps the component small but bakes in the UI and the matching logic. Letting a column supply its own `renderFilter` and `matchesFilter` functions is more powerful and more to maintain. I would ship the simple version with an escape hatch for custom filters, and name server-side filtering as the follow-up once the dataset outgrows the client.
