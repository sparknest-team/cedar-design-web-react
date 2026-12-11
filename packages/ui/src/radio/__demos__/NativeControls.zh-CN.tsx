import { useState } from "react";
import type { RadioValue } from "@cedar-design/ui-react/radio";

export default function NativeControls() {
  const [value, setValue] = useState<RadioValue | null>("email");
  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>图标与原生 input 属性</p>
    <CRadio.Group value={value} onValueChange={setValue} name="channel" aria-label="通知方式">
      <CRadio value="email" id="radio-email" iconSize={24} checkedColor="rebeccapurple"
        checkedIcon={<span aria-hidden="true">●</span>} uncheckedIcon={<span aria-hidden="true">○</span>}>邮件</CRadio>
      <CRadio value="sms">短信</CRadio>
      <CRadio value="readonly" readOnly>只读</CRadio>
    </CRadio.Group>
    <p style={{ margin: 0 }}>当前值：{value}</p>
  </section>;
}
