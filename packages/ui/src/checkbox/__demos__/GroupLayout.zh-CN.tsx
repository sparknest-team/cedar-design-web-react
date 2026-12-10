import { useState } from "react";

export default function GroupLayout() {
  const [vertical, setVertical] = useState(false);
  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>垂直布局</CCheckbox>
    <CCheckbox.Group orientation={vertical ? "vertical" : "horizontal"} defaultValue={["email"]} aria-label="通知渠道">
      <CCheckbox value="email">邮件</CCheckbox>
      <CCheckbox value="sms">短信</CCheckbox>
      <CCheckbox value="push">应用推送</CCheckbox>
    </CCheckbox.Group>
  </div>;
}
