import { useState } from "react";
import type { RadioValue } from "@cedar-design/ui-react/radio";

const options = [
  { label: "Email", value: "email" },
  { label: "Read only", value: "locked", readonly: true },
  { label: "Disabled", value: "disabled", disabled: true },
  { label: "SMS", value: "sms" },
];

export default function KeyboardGroup() {
  const [value, setValue] = useState<RadioValue | null>("email");
  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>Tab enters the group; arrow keys wrap around, and Home / End jump to the first or last item. Read-only items receive focus without changing selection.</p>
    <CRadio.Group value={value} onValueChange={setValue} options={options} aria-label="Notification channel" />
    <p style={{ margin: 0 }}>Current value: {value}</p>
    <CButton onClick={() => setValue(null)}>Clear</CButton>
  </section>;
}
