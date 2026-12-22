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
