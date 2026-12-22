import { useState } from "react";

export default function PopoverPositioning() {
  const [rtl, setRtl] = useState(false);
  const [fit, setFit] = useState(true);
  return (
    <section>
      <CSpace wrap size={12}>
        <CCheckbox checked={rtl} onValueChange={checked => setRtl(checked === true)}>Right to left</CCheckbox>
        <CCheckbox checked={fit} onValueChange={checked => setFit(checked === true)}>Fit reference width</CCheckbox>
      </CSpace>
      <div dir={rtl ? "rtl" : "ltr"} style={{ marginBlockStart: 12 }}>
        <CPopover placement="bottom-start" popupOffset={16} autoFitPopupWidth={fit} autoFitPosition={false}
          title="Delivery window" content="By 4 pm on Friday.">
          <CButton size="sm" style={{ width: 220 }}>View delivery window</CButton>
        </CPopover>
      </div>
    </section>
  );
}
