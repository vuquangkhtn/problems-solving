# Build an undo/redo counter

## Key notes

- **Situation:** A counter with operations (halve, minus one, plus one, double), a history table, and Undo, Redo and Reset buttons.
- **Task:** Model the history so that undo restores the past, redo replays it, and a new action after an undo discards the redo path.
- **Actions:**
  - Describe each operation as data: a label, a type and an amount.
  - Keep two newest-first stacks: the history of performed actions and the history of undone actions.
  - Undo moves the head of the history onto the undo stack and restores the count from before that action. Redo moves it back.
  - Clear the undo stack when a new operation is performed, so undone actions cannot be redone.
  - Derive the disabled state of Undo and Redo from the stack lengths. Reset returns the count to zero and empties both stacks.
- **Result:** After an undo, a new action leaves Redo disabled, and Reset leaves an empty table.

## Talk track

I would model this with two stacks rather than one list. Undo pops the latest action and pushes it onto a redo stack. Redo does the reverse. The two buttons are enabled or disabled purely by whether their stack has anything in it.

The rule that catches people is what happens after an undo. If the user then performs a new action, the redo history no longer makes sense, so it is discarded. An alternative is one list with a pointer marking the present. It works, but every new action has to truncate the list behind the pointer.

This is the command pattern in miniature: each action knows how to apply itself, and the history is a list of commands.
