# Build a searchable CRUD screen

Two parts, each a small CRUD exercise: a user database screen, then a todo list.

## Part I: user database

### Key notes

- **Scope:** A list of users with a search box, first and last name fields, and Create, Update, Delete and Cancel buttons. Each button is enabled only when it applies.
- **Actions:**
  - Keep five pieces of state: the selected user, the search text, the two name fields and the users list.
  - Derive the filtered list and the `canCreate`, `canUpdate` and `canDelete` flags instead of storing them.
  - Submit one `<form>` and route on the clicked button through `event.nativeEvent.submitter` and `FormData`.
  - Mark the name inputs `required`, so the browser blocks empty submissions.
  - Fill the fields when a user is selected. Delete and Cancel also clear the selection.
- **Check:** Create, update and delete all work by keyboard alone, and search filters as you type.

### Talk track

The interesting choice is how four buttons share one form. Each button carries `name="intent"` with a different value, so one submit handler reads the intent and branches once. That gives Enter-key submission and native validation for free, where four click handlers would not.

I would derive everything that follows from state: which buttons are enabled and which users match the search. One thing to fix from the source: its update copies the array but mutates the user object inside it, which is a shared reference. Copy the object too.

## Part II: todo list

### Key notes

- **Scope:** Add tasks through an input and remove them with a Delete button.
- **Actions:**
  - Keep `tasks` and a controlled input in state, and clear the input after a successful add.
  - Generate a stable id from an incrementing counter and use it as the key.
  - Add with `concat` and remove with `filter`, so the array is never mutated.
  - Label the input, and add an `aria-live` region so new tasks are announced.
- **Check:** Tasks add and delete, and a task such as `<script>` renders as text.

### Talk track

This one is small on purpose, and the points are the fundamentals. Keys identify items across renders, and a task's text is not unique, so an id is the right key. An index only works because nothing is reordered.

The other point is safety. Typing `<script>` as a task must show the characters, not run them, which React's default escaping handles. In vanilla DOM that rules out `innerHTML` in favor of `textContent`.
