import { useState } from "react";
import type { RadioValue } from "@cedar-design/ui-react/radio";

export default function KeyboardNavigation() {
  const [rtl, setRtl] = useState(false);
  const [value, setValue] = useState<RadioValue>("morning");

  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>从右到左</CCheckbox>
    <div dir={rtl ? "rtl" : "ltr"}>
      <CRadio.Group value={value} onValueChange={next => { if (next != null) setValue(next); }} aria-label="配送时段">
        <CRadio value="morning">上午</CRadio>
        <CRadio value="noon" disabled>中午（不可用）</CRadio>
        <CRadio value="evening">晚上</CRadio>
        <CRadio value="night">夜间</CRadio>
      </CRadio.Group>
    </div>
    <output aria-label="已选时段">{String(value)}</output>
  </div>;
}
