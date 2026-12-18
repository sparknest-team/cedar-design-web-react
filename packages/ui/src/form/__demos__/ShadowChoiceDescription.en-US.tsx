import { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";

type Choice = "checkbox" | "checkbox-group" | "radio" | "radio-group";

export default function ShadowChoiceDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [kind, setKind] = useState<Choice>("checkbox");
  const [open, setOpen] = useState(false);
  const hint = useId();
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);
  const editor = {
    editMode: "click", open, onOpenChange: setOpen,
    popupContainer: shadow?.ownerDocument.body, "aria-label": "Delivery alerts",
  } as const;
  const fields = {
    checkbox: <CCheckbox {...editor}>Text message</CCheckbox>,
    "checkbox-group": <CCheckbox.Group {...editor} defaultValue={["sms"]}>
      <CCheckbox value="sms" aria-describedby={hint}>Text message</CCheckbox>
      <CCheckbox value="email">Email</CCheckbox>
    </CCheckbox.Group>,
    radio: <CRadio {...editor} value="sms" defaultValue="sms">Text message</CRadio>,
    "radio-group": <CRadio.Group {...editor} defaultValue="sms">
      <CRadio value="sms" aria-describedby={hint}>Text message</CRadio>
      <CRadio value="email">Email</CRadio>
    </CRadio.Group>,
  };
  return <section>
    <label>Control <select value={kind} onChange={event => {
      setOpen(false);
      setKind(event.currentTarget.value as Choice);
    }}>
      <option value="checkbox">Checkbox</option>
      <option value="checkbox-group">Checkbox group</option>
      <option value="radio">Radio</option>
      <option value="radio-group">Radio group</option>
    </select></label>
    <button type="button" onClick={() => setOpen(true)}>Open choice editor</button>
    <p id={hint}>Text messages use your mobile number.</p>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <CForm key={kind} layout="vertical">
        <CForm.Item label="Delivery alerts" validateStatus="danger" help="Add a destination before enabling delivery alerts.">{fields[kind]}</CForm.Item>
      </CForm>, shadow,
    )}
  </section>;
}
