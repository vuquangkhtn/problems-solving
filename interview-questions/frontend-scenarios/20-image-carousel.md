# Build an animated image carousel with at most two images in the DOM

Three parts, each built on the one before: a carousel with one image, then animated transitions, then the same animation with no more than two images mounted.

## Part I: one image in the DOM

### Key notes

- **Scope:** A carousel over an array of image URLs with previous, next and page buttons. It wraps around, shrinks on narrow screens, and keeps only one `<img>` in the DOM at a time.
- **Actions:**
  - Keep one piece of state, the current index, and render a single `<img>` with `key={src}`.
  - Wrap with modulo arithmetic, adding the length before the modulo on the way back so the index never goes negative.
  - Size the frame with `min(600px, 100vw)` and use `object-fit: contain` so images shrink to fit.
  - Give the icon-only buttons `aria-label`s and mark the active page button.
- **Check:** Previous and next wrap at both ends, and the layout holds on a narrow screen.

### Talk track

One index is all the state this needs. The wrap-around uses modulo arithmetic, and the common bug is a negative index when going back from the first image. Adding the length before taking the modulo fixes it.

The single-image constraint rules out the usual technique of a long strip of images, and that is the point of the question. I would also mention accessibility: icon-only buttons need labels, and a screen-reader-only `aria-live` region can announce the new image.

## Part II: animate the transitions

### Key notes

- **Scope:** The current image slides out while the next one slides in, to the left or right depending on the direction.
- **Actions:**
  - Render the images in a row inside an `overflow: hidden` frame, and move the row with `translateX`.
  - Measure the frame with `getBoundingClientRect`, and re-measure on resize with a listener that is removed on cleanup.
  - Enable the transition class only for navigation, not for resize jumps.
  - Track a transitioning flag with `onTransitionEnd`, and disable the controls while it is set.
- **Check:** A resize during a transition and rapid clicks both settle on the right image.

### Talk track

There are three ways to move the row: scroll position, transforms, or the `left` property. Transforms are composited on the GPU and give the most control, so I would use `translateX` with a CSS transition. The offset depends on the frame's width, so it has to be measured rather than assumed.

Rapid clicks are the edge case. I would disable the controls while a transition runs, or queue the target index and commit on `transitionend`. Every image stays in the DOM here, which is fine for a small list. A large one needs lazy loading or virtualization.

## Part III: keep at most two images

### Key notes

- **Scope:** The same animation, with no more than two `<img>` elements mounted at any moment.
- **Actions:**
  - Model the swap as a small state machine: idle, next image mounted off-screen, transitioning, then commit.
  - Mount the next image displaced by one frame width, then start the transition on the next `requestAnimationFrame`.
  - On `transitionend`, commit the index and remove the outgoing image.
  - Keep a `key` on each image, so React reuses the element instead of recreating it and breaking the transition.
- **Check:** The DOM never holds more than two images, in either direction, including at the wrap-around.

### Talk track

This part is hard because a declarative framework renders one state at a time, while an enter and exit animation needs the old and the new element to coexist. So the state has to describe both: the current index and the next one.

The `requestAnimationFrame` step matters. If the new image mounts already at its final position, the browser never paints the start position and no transition runs. Waiting one frame guarantees that it does. Removing the old image on `transitionend` rather than on a timer keeps the two in step. Animation libraries encode exactly this pattern.
