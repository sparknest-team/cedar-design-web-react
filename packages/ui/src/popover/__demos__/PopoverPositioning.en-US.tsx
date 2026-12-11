import { useState } from "react";

export default function PopoverPositioning() {
  const [rtl, setRtl] = useState(false);
  const [fit, setFit] = useState(true);
  return (
    <section>
      <label><input type="checkbox" checked={rtl} onChange={event => setRtl(event.target.checked)} /> Right to left</label>{" "}
      <label><input type="checkbox" checked={fit} onChange={event => setFit(event.target.checked)} /> Fit reference width</label>
      <div dir={rtl ? "rtl" : "ltr"} style={{ marginBlockStart: 12 }}>
        <CPopover placement="bottom-start" popupOffset={16} autoFitPopupWidth={fit} autoFitPosition={false}
          title="Delivery window" content="By 4 pm on Friday.">
          <button type="button" style={{ width: 220 }}>View delivery window</button>
        </CPopover>
      </div>
    </section>
  );
}
