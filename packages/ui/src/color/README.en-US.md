# Color field

Import `Color` from `@cedar-design/ui-react/color` and its styles from `@cedar-design/ui-react/color/style`. The default trigger is a button. Focus it with Tab and open it with Enter or Space. Give a standalone field an accessible name with `aria-label`. In a form, use `id` to associate a label with the button.

[Complete controlled example](./__demos__/ColorFieldDemo.en-US.tsx)

## Editing and saving

- Passing `value` makes the field controlled, including an explicitly supplied `undefined`. Use `defaultValue` to initialize an uncontrolled field.
- Direct editing is the default. With `editMode="click"` or `"dblclick"`, the editor holds a draft. Cancel discards edits. Confirm publishes the changed value through `onChange`.
- Set `clearable` to show the clear button inside the editor. Set `emptyValue` to a string, `null`, or a function that returns the cleared value. When omitted, clearing restores `defaultValue` or yields `undefined` if no default was supplied.
- Confirming a changed draft runs `beforeCommit`. Returning `false` keeps the editor open. If the parent changes the value while a guard is pending, the pending submission is canceled. The third argument exposes the abort `signal`.
- The field inherits `disabled` and `readOnly` independently. Pass `false` to override either setting. Use `readPretty` for a read view, `emptyText` for the empty label, and `renderRead` for custom rendering.

In direct mode, use `open` and `onOpenChange` to control the picker, or use `defaultOpen` for its initial state. `popupContainer` selects where it renders. Explicit field settings take precedence over the equivalent values in `colorPickerProps.triggerProps`. [Controlled panel example](__demos__/ColorControlledPanel.en-US.tsx)

Use `onValueChange` to update the controlled value. If both callbacks are supplied, `onValueChange(value)` runs before `onChange(value)`.

[API reference](API.en-US.md)
