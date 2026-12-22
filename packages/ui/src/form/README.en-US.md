# Form

Collects, validates, and submits field data together with `FormItem`. Labels are rendered by `FormItem`'s `label` prop, while controls provide placeholder text only. Input and selection fields default to the `outline` variant.

[React API reference](./API.en-US.md) · [Examples by section](./EXAMPLES.en-US.md)

## Inherited form state

```tsx
import { useId, useState } from "react";
import { useFormItem } from "@cedar-design/ui-react/form";

function DeliveryNote({ id, value, onChange }: { id: string; value: string; onChange(value: string): void }) {
  const { mergedDisabled, mergedReadonly, mergedSize, mergedStatus, eventHandlers } = useFormItem();
  return (
    <CInput
      id={id}
      aria-label="Delivery note"
      disabled={mergedDisabled}
      readOnly={mergedReadonly}
      size={mergedSize}
      status={mergedStatus}
      value={value}
      onBlur={eventHandlers?.onBlur}
      onValueChange={next => {
        onChange(next ?? "");
        eventHandlers?.onInput?.();
      }}
    />
  );
}

export default function NotificationSettings() {
  const [includePhone, setIncludePhone] = useState(false);
  const noteId = useId();
  const [locked, setLocked] = useState(true);
  const [delivery, setDelivery] = useState(false);
  const [urgent, setUrgent] = useState(true);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  return (
    <CSpace direction="column" align="stretch" size={16}>
      <div>
        <CButton onClick={() => setLocked(previous => !previous)}>
          {locked ? "Enable editing" : "Lock form"}
        </CButton>
      </div>
      <CForm
        layout="horizontal"
        autoLabelWidth
        itemDivider
        labelAlign="start"
        disabled={locked}
        scrollToError="start"
        scrollToErrorOffsetY="12px"
        model={{ delivery, urgent, note }}
        onModelChange={next => {
          setDelivery(next.delivery === true);
          setUrgent(next.urgent === true);
          setNote(String(next.note ?? ""));
        }}
        onReset={() => setSaved(false)}
        onSubmitSuccess={() => setSaved(true)}
      >
        <CForm.Item field="delivery" tooltip="Get updates when your delivery status changes." label="Delivery updates" help="Unlock the form to change delivery updates.">
          <CSwitch value={delivery} onChange={value => { setDelivery(value === true); setSaved(false); }} />
        </CForm.Item>
        <CForm.Item label="Urgent updates" field="urgent" disabled={false} rules={{ type: "boolean", true: true, message: "Enable urgent updates to save." }}>
          <CSwitch value={urgent} onChange={value => { setUrgent(value === true); setSaved(false); }} />
        </CForm.Item>
        <CForm.Item htmlFor={noteId} field="note" label="Delivery note" validateTrigger="blur" rules={{ maxLength: 60, message: "Use at most 60 characters." }}>
          <DeliveryNote id={noteId} value={note} onChange={value => { setNote(value); setSaved(false); }} />
        </CForm.Item>
        <CSpace>
          <CButton htmlType="submit" status="primary">Save settings</CButton>
          <CButton htmlType="reset">Reset settings</CButton>
        </CSpace>
        {saved && <p role="status">Settings saved.</p>}
      </CForm>
      <section aria-label="Delivery contact">
        <CCheckbox checked={includePhone} onValueChange={checked => setIncludePhone(checked === true)}>
          Add a phone number
        </CCheckbox>
        <CForm.Item label="Delivery contact">
          <CSpace wrap>
            <CInput type="email" aria-label={includePhone ? "Email address" : undefined} />
            {includePhone && <CInput type="tel" aria-label="Phone number" />}
          </CSpace>
        </CForm.Item>
      </section>
    </CSpace>
  );
}
```

By default, a field validates on change. For Input, typing triggers `input`, and committing a changed value triggers `change`. For Switch, toggling the value triggers `change`. Set `validateTrigger={["input", "blur"]}` on a Form.Item to check the value during typing and on blur. An empty array leaves validation to submission or an explicit call to `validate` or `validateField`.

Submitting while a field editor is open focuses the editor and calls `onSubmitFailed` with `errors.editing`. Confirm or cancel the draft before submitting again.

When confirming an editor, field rules receive the draft value and a model containing that draft at the field path. A failed rule keeps the editor open. A changed value reaches `beforeCommit` after validation passes and reaches `onChange` after the guard allows it.

Call `resetFields()` on the Form ref to restore all mounted fields, or pass a field path or an array of paths. A reset button inside the form also restores all mounted fields. Apply the resulting model in `onModelChange`, as shown above. Use `setFields` to update selected values or apply server feedback, for example `formRef.current?.setFields({ urgent: { message: "Please confirm this setting." } })`.

Set `scrollToError="start"` or `"end"` to scroll to the first or last invalid field in page order. Use `scrollToErrorOffsetY` to leave room for a fixed header. Call `scrollToField(field)` on the Form ref for manual navigation.

For example, on a form with `id="order"`, `scrollToField("rows[0].name")` locates the field content with ID `order-rows_0_name` inside that form. If the ID occurs more than once, the first match in the current DOM order wins.

In horizontal layout, `autoLabelWidth` aligns all measured labels to the widest visible label. Set `labelColFlex` on a single Form.Item to give it its own width. Use `labelAlign` for the label and `contentAlign` for the control.

Import `formProps` and `formItemProps` from the package root or the `/form` subpath. Set defaults with `Form.setPropsDefaults` or `Form.Item.setPropsDefaults`. Enable `feedback` on an item to show its validation status in Input, InputNumber, and Textarea.

## Accessibility and advanced notes

- Use `setFields` to display a server error. The form retains the error if validation throws. A successful retry clears it.
- When `Activity` in React 19.2 or later hides a `noStyle` field, the parent removes its visible validation feedback. Use `setFields` while the field is hidden to change the feedback it shows when visible again.
- When an Input or Slider editor opens in another DOM root, its form error or plain-text help is provided inside the editor. To reference a custom hint element, mount the editor in the same root as that hint.

## TypeScript

Import form types from the package root or the `/form` entry. Use `FormColProps` for label and control columns, `FormLabelFlex` for label width, and `FormItemAsteriskPosition` and `FormItemValidateStatus` for field decorations.

`FormValidateErrors` is the result of `await form.validate()`. A successful validation returns `undefined`. On failure, the result maps field names to validation errors. The `onSubmitFailed` callback uses `FormSubmitError` for each error and also covers an editor that is still open.

Use `FormFieldEditMode` for the form’s editing mode and `FormBeforeFieldCommit` for a reusable draft guard. The guard receives the proposed and previous values and an abort signal. The triggering event is optional. `FormEmits` describes submit and reset callbacks. `FormSlots` and `FormItemSlots` describe React content props, including `children` and the item’s `label`, `help`, and `extra`.
