# Build a star rating control

## Key notes

- **Situation:** A reusable star rating where hovering a star previews a rating and clicking commits it. Several instances live on one page.
- **Task:** Keep the hover preview and the committed value separate, and make the control work for keyboard and screen-reader users.
- **Actions:**
  - Expose `max`, `value` and `onChange`, so the parent owns the committed rating.
  - Track a `hoveredIndex`. While it is set, every star at or to the left of it is filled. Otherwise the stars up to `value` are.
  - Clear `hoveredIndex` when the mouse leaves, so the display reverts to the committed value.
  - Render the SVG icons with `currentColor`, so the color follows CSS.
  - Go beyond the source: give the group radio semantics and arrow keys, so it is operable by keyboard.
- **Result:** Hover previews and reverts correctly, arrow keys change the value, and "3 of 5" is announced.

## Talk track

I would treat the rating as a controlled component. The parent owns the value, and the widget only owns the hover preview. That keeps instances independent and lets the page decide what to do with a change.

The display rule is a precedence rule: the hovered index overrides the committed value until the mouse leaves. That is one conditional in each star's class name.

The source solution stops at the mouse. A rating is a radio group semantically, so I would add a group role, make one star tabbable, and let the arrow keys change the value. That makes it usable without a mouse and announces the value as a position out of the maximum.
