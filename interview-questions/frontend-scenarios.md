# Scenario-Based Frontend Engineering

## Frontend Scenarios

Practice each answer as a diagnosis, a plan, and a way to check the result. These are hypothetical prompts: adapt the talk tracks to your own experience rather than claiming work you have not done.

### React & Performance

1. [Your React application renders 100K+ records. How would you optimize the UI without compromising user experience?](./frontend-scenarios/01-large-react-list.md)
2. [Your website has slow loading times for users across different countries. How would you improve global performance?](./frontend-scenarios/02-global-performance.md)
3. [A production SPA is consuming more memory over time. How would you investigate and resolve the memory leak?](./frontend-scenarios/03-spa-memory-leak.md)
4. [A third-party library breaks after an upgrade. How would you debug, manage compatibility, and prevent regressions?](./frontend-scenarios/04-library-upgrade.md)
5. [How would you use React DevTools and browser profiling tools to identify unnecessary renders and performance bottlenecks?](./frontend-scenarios/05-react-profiling.md)

### Architecture & Problem Solving

6. [You need to modernize a legacy frontend application. How would you plan the migration without disrupting existing functionality?](./frontend-scenarios/06-legacy-migration.md)
7. [How would you protect sensitive information and prevent common security vulnerabilities in frontend applications?](./frontend-scenarios/07-frontend-security.md)
8. [A UI behaves differently across browsers and devices. How would you identify the root cause and fix it?](./frontend-scenarios/08-cross-browser-ui.md)
9. [A critical feature starts failing during peak traffic. What immediate steps would you take to mitigate the impact?](./frontend-scenarios/09-peak-traffic-incident.md)
10. [How would you structure state management in a complex React application to minimize unnecessary re-renders?](./frontend-scenarios/10-react-state-management.md)

### Advanced Frontend Engineering

11. [How would you build frontend monitoring to track errors, performance metrics, and user-impacting issues?](./frontend-scenarios/11-frontend-monitoring.md)
12. [You need to process and display huge datasets without freezing the browser. What techniques would you use?](./frontend-scenarios/12-large-datasets.md)
13. [How would you implement an A/B testing system that safely rolls out experiments and tracks results?](./frontend-scenarios/13-ab-testing.md)
14. [A CSS animation performs poorly on mobile. How would you profile, debug, and optimize it?](./frontend-scenarios/14-mobile-animation.md)
15. [How would you architect real-time UI updates in React using WebSockets or Server-Sent Events?](./frontend-scenarios/15-realtime-react.md)
16. [How would you design a live-tracking map for officers and police?](./frontend-scenarios/16-live-tracking-map.md)

### Overlays and keyboard widgets

17. [Build an accessible modal dialog without `<dialog>`](./frontend-scenarios/17-modal-dialog.md)
18. [Build accessible tabs](./frontend-scenarios/18-tabs.md)
19. [Build a file explorer tree view](./frontend-scenarios/19-file-explorer.md)
20. [Build an animated image carousel with at most two images in the DOM](./frontend-scenarios/20-image-carousel.md)
21. [Build a transfer list with select-all](./frontend-scenarios/21-transfer-list.md)
22. [Build a star rating control](./frontend-scenarios/22-star-rating.md)

### Data-heavy UI

23. [Build a data table with pagination, sorting and filters, then make it generic](./frontend-scenarios/23-data-table.md)
24. [Build a "load more" feed on a two-level API](./frontend-scenarios/24-load-more-feed.md)
25. [Build a searchable CRUD screen](./frontend-scenarios/25-crud-screen.md)
26. [Fetch, bucket and chart data without a chart library](./frontend-scenarios/26-chart-from-fetch.md)
27. [Build a like button against a flaky API](./frontend-scenarios/27-like-button.md)

### Forms and input

28. [Build a one-time code (OTP) input](./frontend-scenarios/28-auth-code-input.md)
29. [Build a validated sign-up form, and a contact form with no JavaScript](./frontend-scenarios/29-form-validation.md)
30. [Build forms with dependent and computed fields](./frontend-scenarios/30-dependent-form-fields.md)

### Pointer and selection

31. [Build drag-to-select on a grid and a drag-to-paint canvas](./frontend-scenarios/31-drag-selection.md)
32. [Build a nested checkbox tree](./frontend-scenarios/32-nested-checkboxes.md)

### Timers, animation and history

33. [Build a stopwatch and a digital clock](./frontend-scenarios/33-stopwatch-and-clock.md)
34. [Animate a queue of progress bars](./frontend-scenarios/34-progress-bars.md)
35. [Build an undo/redo counter](./frontend-scenarios/35-undo-redo-counter.md)
36. [Build timed state machines: traffic light and grid lights](./frontend-scenarios/36-timed-state-machines.md)

### Games

37. [Build tic-tac-toe, then generalize to N×N with M in a row](./frontend-scenarios/37-tic-tac-toe.md)
38. [Build Connect Four](./frontend-scenarios/38-connect-four.md)
39. [Build a memory match game](./frontend-scenarios/39-memory-game.md)
40. [Build Wordle](./frontend-scenarios/40-wordle.md)
41. [Build Whack-a-Mole](./frontend-scenarios/41-whack-a-mole.md)

### CSS layout

42. [Build the Holy Grail layout and a tweet card from a pixel spec](./frontend-scenarios/42-holy-grail-and-tweet-card.md)

### What interviewers evaluate

- Problem solving and debugging
- React performance and frontend architecture
- Browser fundamentals, security, and reliability
- Clear tradeoffs and evidence that a change worked
- UI implementation: component design, accessibility, events and timers
