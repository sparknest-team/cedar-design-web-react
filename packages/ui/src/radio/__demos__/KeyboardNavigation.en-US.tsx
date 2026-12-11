import { useState } from "react";
import type { RadioValue } from "@cedar-design/ui-react/radio";

export default function KeyboardNavigation() {
  const [rtl, setRtl] = useState(false);
  const [value, setValue] = useState<RadioValue>("morning");

  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>Right to left</CCheckbox>
    <div dir={rtl ? "rtl" : "ltr"}>
      <CRadio.Group value={value} onValueChange={next => { if (next != null) setValue(next); }} aria-label="Delivery window">
        <CRadio value="morning">Morning</CRadio>
        <CRadio value="noon" disabled>Noon (unavailable)</CRadio>
        <CRadio value="evening">Evening</CRadio>
        <CRadio value="night">Night</CRadio>
      </CRadio.Group>
    </div>
    <output aria-label="Selected window">{String(value)}</output>
  </div>;
}
