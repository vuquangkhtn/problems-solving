# Build the Holy Grail layout and a tweet card from a pixel spec

Two CSS exercises, each with its own lesson: a page layout in Flexbox, then a component built to a design spec.

## Part I: Holy Grail layout

### Key notes

- **Scope:** A header, a footer and three columns, with fixed-width side columns, a fluid center, equal-height columns and a footer pinned to the bottom even when the page is short.
- **Actions:**
  - Make the page a vertical flexbox with `min-height: 100vh`.
  - Let the row of columns grow with `flex-grow: 1`, which pushes the footer down.
  - Keep `nav` and `aside` at a fixed width with `flex-shrink: 0`, so they do not shrink under wide content.
  - Let `main` take the remaining space.
- **Check:** The layout holds with short content, long content and very wide content.

### Talk track

Flexbox is the most widely supported answer here. The page is a column: header, the row of columns, footer. With `min-height: 100vh` on the page and `flex-grow: 1` on the row, the footer sticks to the bottom even when there is little content.

The common miss is `flex-shrink: 0`. Without it, the side columns narrow when the main content is wide. A CSS Grid version with named areas is the modern alternative, and I would mention it as a matter of browser support and team preference.

## Part II: tweet card

### Key notes

- **Scope:** Rebuild a tweet card from a design: avatar, name and handle, message, and a row of actions with icons and counts.
- **Actions:**
  - Lay out the card with flexbox. Give the action row `justify-content: space-between` and a maximum width.
  - Use `gap` for spacing, which renders nothing when an element is absent, such as a missing count.
  - Keep shared sizes, such as the avatar, in CSS variables so they stay in sync.
  - Set the SVG icons to `fill: currentColor`, and mark them `aria-hidden`.
- **Check:** The card holds down to a three hundred pixel wide viewport, and the action row respects its maximum width on wide screens.

### Talk track

This is turning a designer's mock into code, and the skill is reading the spec: sizes, colors and spacing. Flexbox covers nearly all of it.

Two details are worth raising. `gap` beats margins between siblings, because no spacing is rendered when an element is missing. And very long names need a truncation strategy, which is the natural follow-up question.
