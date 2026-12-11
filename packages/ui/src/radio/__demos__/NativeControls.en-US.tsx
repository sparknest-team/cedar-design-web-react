import { useState } from "react";
import type { RadioValue } from "@cedar-design/ui-react/radio";

export default function NativeControls() {
  const [value, setValue] = useState<RadioValue | null>("email");
  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>Icons and native input attributes</p>
    <CRadio.Group value={value} onValueChange={setValue} name="channel" aria-label="Notification channel">
      <CRadio value="email" id="radio-email" iconSize={24} checkedColor="rebeccapurple"
        checkedIcon={<span aria-hidden="true">●</span>} uncheckedIcon={<span aria-hidden="true">○</span>}>Email</CRadio>
      <CRadio value="sms">SMS</CRadio>
      <CRadio value="readonly" readOnly>Read only</CRadio>
    </CRadio.Group>
    <p style={{ margin: 0 }}>Current value: {value}</p>
  </section>;
}
