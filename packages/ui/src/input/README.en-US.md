# Input

[React API reference](./API.en-US.md)

[Examples by section](./EXAMPLES.en-US.md)

- [Asynchronous commit approval](__demos__/commit-approval.en-US.tsx)

`emptyValues` defines which model values are empty and overrides the Form.Item and Form settings. Required validation uses this list for direct input and popup confirmation. `emptyValue` picks the model value written on clear. [Required input and custom empty values](__demos__/required-empty.en-US.tsx)

[Async validation feedback](__demos__/form-feedback.en-US.tsx)

## Name and password

```tsx
import { useState } from 'react'

export default function AccountFields() {
  const [value, setValue] = useState<string | null>('')
  return <>
    <CInput aria-label="Name" value={value} onChange={setValue} clearable placeholder="Name" />
    <CInputPassword aria-label="Password" />
  </>
}
```

[Default value and remounting](__demos__/default-value.en-US.tsx)

[Clear value and keyboard deletion](__demos__/empty-value.en-US.tsx)

In click-to-edit mode you can select and copy the displayed text without opening the editor. Activate the pencil button, or focus the field and press F2, to edit.

The `onClick` handler receives a mouse event on the field wrapper. Use `event.target` for the clicked element and the input ref for the native control. Clicking a non-interactive prefix focuses the input. The clear button runs `onClear` and returns focus to the input. Disabled fields suppress `onClick`.

Use `onValueChange(value)` to update a controlled value. During direct editing it runs before `onChange`. In the popup editor the parent receives the value when the edit is accepted.

When a parent supplies `value` and later removes it or sets it to `undefined`, the field becomes editable with an empty value. This switch does not trigger `onChange`.

With `modelModifiers={{ trim: true }}`, `onChange` receives text with its leading and trailing whitespace removed. An uncontrolled field keeps the whitespace visible until commit. During IME composition, the field waits for the candidate to be confirmed before applying the length limit and trimming the value.

Import `inputProps`, `inputPasswordProps`, `inputGroupProps` from the package root or `/input`. Call `Input.setPropsDefaults({ maxLength: 40 })` at application startup to configure defaults. Explicit field props take precedence. Set a configured key to `undefined` to restore its original default.

The native input uses `autocomplete="off"`.

In direct edit mode, set the `form` prop on Input and Button to the same form ID to associate controls outside the form. A button with `htmlType="submit"` runs native validation. Use `new FormData(form, event.submitter)` to include the activated button’s name and value.

Resetting the native form restores an uncontrolled Input to its original `defaultValue`. A controlled Input displays its current `value`. The reset itself does not call `onChange` or `onCommit`.

In the popup editor, pressing Enter to choose an IME candidate keeps the draft open. If the parent replaces `value` during composition, the editor requests to close. When the parent keeps `open={true}`, the field displays the replacement value and discards late input from the previous composition.

If the suffix contains a dialog, you can dismiss it while composing text there and still press Enter to confirm the outer input draft.

## Edit and confirm

Confirm to save the draft. Cancel restores the previous name.

```tsx
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { useRef, useState } from "react";
import { type InputHandle } from "@cedar-design/ui-react/input";

export default function EditName() {
  const editor = useRef<InputHandle>(null);
  const [name, setName] = useState<string | null>("Sam");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <button type="button" onClick={() => editor.current?.select()}>Select name</button>
      <CInput instanceRef={editor} aria-label="Name" editMode="click" value={name} onChange={setName} />
      <p>Saved name: {name}</p>
    </CConfigProvider>
  );
}
```

## Custom clear button

Enable `clearable` and use `renderClearIcon={({ buttonProps }) => ...}` to render a button. Spread `buttonProps` onto your button to keep the localized accessible name, focus handling and clear action.

## Controlled input formatting

Type a letter in the middle of the number. The field keeps its digits and you can continue typing at the same position.

```tsx
import { useState } from "react";

export default function ParcelNumber() {
  const [number, setNumber] = useState("1234");
  return <label>Parcel number
    <CInput name="parcelNumber" data-field="parcel-number" inputMode="numeric"
      value={number} onChange={text => setNumber((text ?? "").replace(/[^0-9]/g, ""))} />
  </label>;
}
```

## Grouped password input

Showing or hiding the password preserves the current selection and its direction. When controlling `visibility`, use `onVisibilityChange` to decide when to apply the change.

```tsx
import { useState } from "react";

export default function AccessPhrase() {
  const [reading, setReading] = useState(false);
  return <>
    <CForm readPretty={reading}>
      <CInput.Group>
        <CInput.GroupLabel>Access phrase</CInput.GroupLabel>
        <CInput.Password aria-label="Access phrase" defaultValue="demo-pass" defaultVisibility />
      </CInput.Group>
    </CForm>
    <button type="button" onClick={() => setReading(!reading)}>{reading ? "Return to editing" : "View read mode"}</button>
  </>;
}
```

## Loading feedback

Toggle loading to compare the default indicator and loading line. Both fields remain editable. Click the third field to edit the same value in a dialog.

```tsx
import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function LoadingFields() {
  const [busy, setBusy] = useState(true);
  const [value, setValue] = useState<string | null>("Delivery instructions");
  return <CConfigProvider locale={cedarEnUS}>
    <label><input type="checkbox" checked={busy} onChange={event => setBusy(event.target.checked)}/> Loading</label>
    <CInput aria-label="Default indicator" value={value} onChange={setValue} loading={busy} clearable/>
    <CInput aria-label="Loading line" value={value} onChange={setValue} loading={busy} loadingMode="line" clearable/>
    <CInput aria-label="Click to edit" value={value} onChange={setValue} loading={busy} editMode="click"/>
  </CConfigProvider>;
}
```

## Prefix and suffix descriptions

The website example uses `aria-describedby` to associate the domain input with its visible `https://` prefix and `.com` suffix. Each instance uses `useId()` so that multiple domain fields on the same page reference their own descriptions. [View the complete example](./__demos__/group.en-US.tsx)

In direct edit mode, clicking Clear while choosing an IME candidate preserves the draft. After composition ends, clearing calls `onClear` before resolving an `emptyValue` function. If the function returns the current value, the field still calls `onChange` and skips `onCommit`.

Use `InputEmits` to type a set of input callbacks and `InputSlots` for `prefix`, `suffix`, `renderRead`, and `renderClearIcon`. The password field also accepts `onVisibilityChange` and `onVisibilityUpdate` through `InputPasswordEmits` and uses `InputPasswordSlots` for its content. `InputGroupSlots` describes the group’s children. In direct editing mode, a ref typed with `InputExpose` or `InputPasswordExpose` gives access to the native input, including `focus()`, `select()`, and `blur()`. Import these types from the package root or `/input`.

In direct editing mode, clearing with `modelModifiers={{ trim: true }}` and a clear value of `" reset "` passes `"reset"` to `onValueChange` and the original `" reset "` to `onCommit`. Once the parent accepts the value, blurring the field does not commit it again.
