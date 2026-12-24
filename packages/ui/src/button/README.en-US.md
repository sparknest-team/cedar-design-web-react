# Button

[React API reference](./API.en-US.md)

[Examples by section](./EXAMPLES.en-US.md)

- [Full-width button](__demos__/block.en-US.tsx)
- [Group inheritance and overrides](__demos__/group-inheritance.en-US.tsx)
- [Loading animations, layouts and sizes](__demos__/loading-gallery.en-US.tsx)

[Disabled and loading links](__demos__/disabled.en-US.tsx)

Button and ButtonGroup default to the outline variant. A busy link loses its destination and a busy native button is disabled.

Import `Button`, `ButtonGroup`, `buttonProps` and `buttonGroupProps` from the package root or the `/button` subpath. `Button.Group` is the same component as `ButtonGroup`. Call `Button.setPropsDefaults({ round: true })` to configure round buttons and pass `round={false}` to override an individual button. Pass `{ round: undefined }` to restore the original default.

```tsx
import { useState } from "react";

export default function ButtonExample() {
  const [saved, setSaved] = useState(false);

  return (
    <CButton.Group size="md">
      <CButton status="primary" onClick={() => setSaved(true)}>
        {saved ? "Saved" : "Save"}
      </CButton>
      <CButton component="a" href="https://react.dev/reference/react-dom/components/button">Help</CButton>
    </CButton.Group>
  );
}
```

The group ref points to the native div. Read `ref.current?.buttonGroupProvider` for the current read-only group settings, including size, variant, colors, disabled state, orientation and elevation. A reference saved from this property reflects later changes to the same group.

Choose from `default`, `standard`, `text`, `outline`, and `tonal`. The default appearance is `outline`. Choose a variant, size, and background to compare all eight semantic statuses. [Compare button statuses](./__demos__/variants.en-US.tsx)

## Form submission and reset

For a toolbar outside the form, set the button’s `form` attribute to the form’s `id`. A submit button runs that form’s native validation. Reading `new FormData(form, submitter)` includes the submit button’s `name` and `value`. A reset button restores the initial values of uncontrolled fields in the associated form.

```tsx
import { useState } from "react";

export default function HandoverForm() {
  const [submitted, setSubmitted] = useState("");
  const [previewStatus, setPreviewStatus] = useState("");
  return (
    <CForm
      onSubmit={(_result, event) => {
        setSubmitted(String(new FormData(event.currentTarget).get("location") ?? ""));
      }}
      onReset={() => setSubmitted("")}
    >
      <CFormItem label="Handover location">
        <CInput name="location" defaultValue="Receiving dock" />
      </CFormItem>
      <CSpace wrap size={12}>
        <CButton htmlType="submit">Submit location</CButton>
        <CButton htmlType="reset">Reset location</CButton>
        <CButton focusable={false}>Skip keyboard focus</CButton>
        <CButton
          onFocus={() => setPreviewStatus("Preview focused")}
          onBlur={() => setPreviewStatus("Preview lost focus")}
          onClick={() => setPreviewStatus("Preview activated")}
        >
          Preview location
        </CButton>
      </CSpace>
      <output aria-live="polite">{submitted}</output>
      <output aria-live="polite">{previewStatus}</output>
    </CForm>
  );
}
```

When a menu or input is rendered outside the button through a portal, typing in it leaves the button’s shortcuts idle. The button’s `onKeyDown`, `onKeyUp`, and their capture handlers receive keystrokes from the button and its DOM descendants. Enter activates an action in the external menu. Click, pointer-down, touch-start, focus and blur capture handlers on the trigger observe interactions within its own DOM.

## Button and input sizes

```tsx
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonSizes() {
  return <section aria-label="Button and input sizes" style={{ display: "grid", gap: 16 }}>
    {sizes.map(size => <div key={size} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
      <span>{size}</span>
      <CInput size={size} aria-label={`Keyword ${size}`} placeholder="Keyword" style={{ width: 140 }} />
      <CButton size={size}>Button</CButton>
      <CButton size={size} icon={<CIconSearch />}>Search</CButton>
    </div>)}
    <CButton block>Full width</CButton>
  </section>;
}
```

## Group content

```tsx
import { useState } from "react";

export default function GroupContent() {
  const [stacked, setStacked] = useState(false);
  const [vertical, setVertical] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox checked={stacked} onValueChange={next => setStacked(next === true)}>Stack icons above labels</CCheckbox>
        <CCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>Vertical group</CCheckbox>
        <CCheckbox checked={loading} onValueChange={next => setLoading(next === true)}>Load save action</CCheckbox>
      </CSpace>
      <CButton.Group aria-label="Save or cancel" status="primary" stacked={stacked} vertical={vertical}>
        <CButton icon={<CIconCheck />} loading={loading}>Save</CButton>
        <CButton icon={<CIconClose />}>Cancel</CButton>
      </CButton.Group>
    </CSpace>
  );
}
```

## Ripple and elevation

```tsx
import { useState } from "react";

export default function ButtonFeedback() {
  const [ripple, setRipple] = useState(true);
  const [elevation, setElevation] = useState(0);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap align="center">
        <CCheckbox checked={ripple} onValueChange={next => setRipple(next === true)}>Ripple feedback</CCheckbox>
        <label>
          Elevation
          <CInputNumber
            min={0}
            max={24}
            value={elevation}
            onValueChange={next => setElevation(typeof next === "number" ? next : 0)}
            aria-label="Button elevation"
          />
        </label>
      </CSpace>
      <CButton variant="default" ripple={ripple} elevation={elevation}>Click to compare feedback</CButton>
    </CSpace>
  );
}
```
