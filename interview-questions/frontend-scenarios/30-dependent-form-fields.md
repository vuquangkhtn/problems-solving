# Build forms with dependent and computed fields

Five small exercises that share one question: when should form values be state, and when is the DOM enough? They run from dependent fields to computed results.

## Part I: flight booker

### Key notes

- **Scope:** Book a one-way or round-trip flight. The return date appears only for round trips, dates cannot be in the past, and the return cannot precede the departure.
- **Actions:**
  - Use controlled inputs, so one field's validation can depend on another field's value.
  - Render the return field only for round trips.
  - Use `<input type="date">` with a `min` on both dates. The return `min` tracks the departure date.
  - Default both dates to tomorrow, and format the success message with `padStart`.
- **Check:** Past dates and a return before the departure are both rejected.

### Talk track

This is the case for controlled inputs. The return date's minimum depends on the departure date, so the form needs the departure value in state to recompute it on every change. An uncontrolled form would need the same check written by hand in the submit handler.

Native date pickers accept a `min` attribute, so most of the validation is declarative. I would still validate on submit as a final gate.

## Part II: temperature converter

### Key notes

- **Scope:** Two inputs, Celsius and Fahrenheit. Entering a number in either fills the other, and a non-numeric value blanks the other field.
- **Actions:**
  - Keep two string states. Each `onChange` converts the value and sets the other field.
  - Convert with `Number()`, and treat `NaN` as invalid.
  - Treat the empty string separately, because `Number('')` is `0`.
  - Round to four decimals with `toFixed`.
- **Check:** Zero and blank behave differently, and a non-numeric entry blanks the other field.

### Talk track

Two fields that update each other are a state modeling question. Each input keeps its own string and writes the other, so there is no single source of truth to loop.

The details are where it goes wrong. `Number('')` returns zero, so an empty field must be told apart from a real zero, or the other field shows 32 degrees from nothing. And rounding is the trickiest part to get right. Both the rounding rule and the invalid-input behavior are requirements an interviewer may not state, so I would ask.

## Part III: mortgage calculator

### Key notes

- **Scope:** Enter a loan amount, an annual rate and a term in years. Show the monthly payment, the total paid and the total interest.
- **Actions:**
  - Keep the inputs uncontrolled, and read them once on submit with `FormData`.
  - Submit from the form's `onSubmit`, so the button and Enter both work, and call `preventDefault()`.
  - Parse with `parseFloat`, and treat `NaN` as an error.
  - Apply the payment formula, and round to two decimals with `Intl.NumberFormat`.
  - Put the results in an `aria-live="polite"` container.
- **Check:** Blank or non-numeric input shows an error, and a rate of zero does not divide by zero.

### Talk track

Nothing here depends on a previous keystroke, so the values do not need to be state. Reading them from the form on submit is less code and less rendering.

Two things are easy to miss. The readme itself notes that the validation and rounding rules may not be given, so clarifying them is part of the answer. And a rate of zero makes the standard formula divide by zero. That case has a simpler payment: the loan divided by the number of months.

## Part IV: generate a table

### Key notes

- **Scope:** A form with rows and columns. On submit it generates a table filled with the numbers from one upward in a back-and-forth order.
- **Actions:**
  - Keep the inputs uncontrolled, and read them on submit with `FormData`.
  - Use `min={1}` and `type="number"` for validation instead of custom checks.
  - Call `preventDefault()`. Without it, the submit reloads the page.
  - Build the cells with nested `Array.from({ length })`, and place `<tr>` elements inside `<tbody>`.
- **Check:** Empty or zero values never generate a table.

### Talk track

Only the generated dimensions need to be state. Holding the raw input values as well would add state that nothing reads between renders.

The interview points are small but common: `preventDefault()` on submit, letting HTML attributes do the validation, and the table structure, where rows belong inside a `<tbody>` and not directly under `<table>`.

## Part V: dice roller

### Key notes

- **Scope:** Choose one to twelve dice and roll them. The results appear in rows of three.
- **Actions:**
  - Validate with `<input type="number" required min={1} max={12}>`.
  - Read the count from `FormData` with the unary `+` operator.
  - Generate values with `Math.floor(Math.random() * 6) + 1`, which never yields zero.
  - Lay the dice out with a three-column grid, and draw the pips in CSS.
  - Announce results with `role="status"`, `aria-live="polite"` and a visually hidden text summary.
- **Check:** Thirteen is rejected, and the result reaches a screen reader.

### Talk track

Native validation covers the whole requirement here: minimum, maximum and required. Custom checks would repeat what the browser already does.

The accessibility point is worth saying out loud. Dice drawn in CSS mean nothing to a screen reader, so the result needs a text equivalent. And it should sit in a live region, so it is announced after each roll.
