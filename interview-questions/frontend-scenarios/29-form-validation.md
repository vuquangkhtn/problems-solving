# Build a validated sign-up form, and a contact form with no JavaScript

Two parts, each a form exercise: a sign-up form with validation, then a contact form that must work without JavaScript.

## Part I: sign-up form

### Key notes

- **Scope:** A sign-up form with username, email, password and a confirmation. The rules: an alphanumeric username of at least four characters, a valid email, and a password of at least six characters that matches its confirmation.
- **Actions:**
  - Lean on native validation: `required`, `pattern`, `minlength`, `type="email"` and `type="password"`.
  - Add JavaScript only for the rule the platform cannot express, which is that the two passwords match.
  - Intercept the submit event with `preventDefault()`, and send the fields with `FormData`.
  - Link each error to its input with `aria-describedby`, and toggle `aria-invalid`.
  - Associate labels with `for` and `id` rather than wrapping the input, which some assistive technology does not support.
- **Check:** Errors are announced, the form submits by keyboard, and the server still re-validates everything.

### Talk track

If there is no requirement for custom validation styling, native HTML validation saves time and shows HTML knowledge. Most rules are attributes, and the browser supplies the messages and the focus handling.

One rule cannot be native: comparing two fields. That needs a submit handler, which also needs `preventDefault()` so the page does not reload. To make the custom error accessible, it gets an id, the input points at it with `aria-describedby`, and the input is flagged with `aria-invalid`.

Client validation is for the user's convenience only. The server validates everything again, because any client check can be bypassed.

## Part II: contact form

### Key notes

- **Scope:** A name, email and message form that submits to a server endpoint with no JavaScript at all.
- **Actions:**
  - Use `<form action="…" method="post">`. The browser serializes the fields and sends them.
  - Give each field a `name`. That is what becomes a key in the submitted data.
  - Use a `<button>` with the default `type="submit"`, `type="email"` for the email, and a `<textarea>` for the message.
  - Associate each `<label>` with its input through `for`.
- **Check:** The form submits with scripts disabled, and Enter submits from a text field.

### Talk track

This one is a reminder of what the platform does for free. A form with an `action`, a `method` and named fields needs no script: the browser encodes the fields and sends them. A button inside the form submits by default, and Enter in a text field does too. In a textarea, Enter adds a newline instead.

It is worth knowing the limits as well. There is no client-side validation beyond the basic types, no control over the response, and the page navigates away. That is the trade-off between a plain form and one driven by `fetch`.
