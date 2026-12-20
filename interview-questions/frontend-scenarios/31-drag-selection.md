# Build drag-to-select on a grid and a drag-to-paint canvas

Two drag exercises, each with its own lesson: drawing a selection rectangle, then painting while the mouse is held down.

## Part I: drag-to-select

### Key notes

- **Scope:** A ten by ten grid. Hold the mouse button and drag to draw a rectangle, and the cells it overlaps become selected. Clicking elsewhere clears the selection.
- **Actions:**
  - Record the origin on `mousedown`. Attach `mousemove` and `mouseup` listeners to the window, and remove them when the drag ends or the component unmounts.
  - Position the rectangle with `Math.min` for its corner and `Math.abs` for its size, so dragging in any direction works.
  - Hit-test each cell by comparing `getBoundingClientRect()` against the rectangle.
  - Keep the selected cells in a `Set`.
- **Check:** Dragging past the grid still selects the right cells, and a new rectangle replaces the old selection.

### Talk track

The rectangle math is simpler than it looks. The top-left corner is the smaller of the two x values and the smaller of the two y values, and the size is the absolute difference. Direction no longer matters.

The listeners belong on the window rather than the grid, because the pointer leaves the grid during a drag. They are added when the drag starts and removed when it ends, with the same removal in the effect's cleanup so nothing leaks. It is also worth mentioning pointer events, which unify mouse and touch.

## Part II: drag-to-paint

### Key notes

- **Scope:** A grid of cells, a palette of colors, and Draw and Erase modes. Click or drag to paint with the selected color or to erase.
- **Actions:**
  - Keep the canvas as a two-dimensional array of colors, and a mode flag for drawing or erasing.
  - Track `isDragging`, set on `mousedown` and cleared on `mouseup`.
  - Paint on `mousedown`, then on `mouseenter` of each cell while dragging.
  - Render the cells as buttons so each one is reachable by keyboard, and label the color swatches.
- **Check:** Paint and erase work by dragging, and the swatches are named.

### Talk track

The event choice is the point. `click` only fires when the button is released, so painting would lag behind the pointer. `mousedown` fires the moment the button goes down, and `mouseenter` carries it across cells while dragging.

The second choice is the data model. A grid of cells held in state makes an undo history and persistence straightforward later. I would also mention a keyboard alternative for painting, since a drag gesture has no keyboard equivalent by default.
