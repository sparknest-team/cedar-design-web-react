import { useId, useState } from "react";
import { useFormItem } from "@cedar-design/ui-react/form";

function DeliveryNote({ id, value, onChange }: { id: string; value: string; onChange(value: string): void }) {
  const { mergedDisabled, mergedReadonly, mergedStatus, eventHandlers } = useFormItem();
  return <input id={id} aria-label="Delivery note" disabled={mergedDisabled} readOnly={mergedReadonly}
    aria-invalid={mergedStatus === "danger" || undefined} value={value} onBlur={eventHandlers?.onBlur}
    onChange={event => { onChange(event.currentTarget.value); eventHandlers?.onInput?.(event); }} />;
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
    <section>
      <button type="button" onClick={() => setLocked(previous => !previous)}>
        {locked ? "Enable editing" : "Lock form"}
      </button>
      <CForm layout="horizontal" autoLabelWidth itemDivider labelAlign="start" disabled={locked} scrollToError="start" scrollToErrorOffsetY="12px" model={{ delivery, urgent, note }}
        onModelChange={next => { setDelivery(next.delivery === true); setUrgent(next.urgent === true); setNote(String(next.note ?? "")); }}
        onReset={() => setSaved(false)} onSubmitSuccess={() => setSaved(true)}>
        <CForm.Item field="delivery" tooltip="Get updates when your delivery status changes." label="Delivery updates" help="Unlock the form to change delivery updates.">
          <CSwitch value={delivery} onChange={value => { setDelivery(value === true); setSaved(false); }} />
        </CForm.Item>
        <CForm.Item label="Urgent updates" field="urgent" disabled={false} rules={{ type: "boolean", true: true, message: "Enable urgent updates to save." }}>
          <CSwitch value={urgent} onChange={value => { setUrgent(value === true); setSaved(false); }} />
        </CForm.Item>
        <CForm.Item htmlFor={noteId} field="note" label="Delivery note" validateTrigger="blur" rules={{ maxLength: 60, message: "Use at most 60 characters." }}>
          <DeliveryNote id={noteId} value={note} onChange={value => { setNote(value); setSaved(false); }} />
        </CForm.Item>
        <button type="submit">Save settings</button>
        <button type="reset">Reset settings</button>
        {saved && <p role="status">Settings saved.</p>}
      </CForm>
      <section aria-label="Delivery contact">
        <label><input type="checkbox" checked={includePhone} onChange={event => setIncludePhone(event.target.checked)}/> Add a phone number</label>
        <CForm.Item label="Delivery contact">
          <input type="email" aria-label={includePhone ? "Email address" : undefined}/>
          {includePhone && <input type="tel" aria-label="Phone number"/>}
        </CForm.Item>
      </section>
    </section>
  );
}
