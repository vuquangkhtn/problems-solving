# Build a one-time code (OTP) input

## Key notes

- **Situation:** A six-digit verification code split across six inputs. Focus advances by itself, and Submit and Reset buttons sit below.
- **Task:** Get focus, Backspace and paste right, and block submission until the code is complete.
- **Actions:**
  - Render six controlled inputs with `maxLength={1}`. Keep the digits and the focused index in state, and focus an input through a ref when it becomes the focused one.
  - Handle digits in `keydown`, because `onChange` does not fire when the same digit replaces itself.
  - On Backspace, clear the field if it holds a digit. Otherwise move focus to the previous field.
  - Handle `paste` on the group and fill the fields from `clipboardData`.
  - Use `inputMode="numeric"` and `autoComplete="one-time-code"` for mobile keyboards and code autofill.
  - Disable Submit until all six fields are filled, and Reset when all are empty. Lock the inputs while submitting.
- **Result:** A pasted code fills all six fields, Backspace steps back through empty fields, and the on-screen keyboard offers digits only.

## Talk track

Focus management is the hard part of this component. Each field holds one character, so the component has to move focus itself: forward after a digit, and backward on Backspace in an empty field. I would keep the focused index in state and focus the matching input in an effect.

The second subtlety is the events. Typing the same digit over an existing one does not trigger `onChange`, so digits are read from `keydown`. Paste is a separate event on the group, because the user pastes into one field but expects all six to fill.

I would ask about the edge cases the prompt leaves open: letters, partial codes and SMS autofill. The last one is why `autoComplete="one-time-code"` matters. Without it, the browser will not offer to fill the code.
