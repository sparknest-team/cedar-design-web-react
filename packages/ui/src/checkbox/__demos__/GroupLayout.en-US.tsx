import { useState } from "react";

export default function GroupLayout() {
  const [vertical, setVertical] = useState(false);
  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>Vertical layout</CCheckbox>
    <CCheckbox.Group orientation={vertical ? "vertical" : "horizontal"} defaultValue={["email"]} aria-label="Notification channels">
      <CCheckbox value="email">Email</CCheckbox>
      <CCheckbox value="sms">SMS</CCheckbox>
      <CCheckbox value="push">App notifications</CCheckbox>
    </CCheckbox.Group>
  </div>;
}
