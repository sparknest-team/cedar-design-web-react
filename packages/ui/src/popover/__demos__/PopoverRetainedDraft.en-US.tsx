import { useState } from "react";

export default function PopoverRetainedDraft() {
  const [reset, setReset] = useState(false);
  return (
    <section>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={reset} onValueChange={checked => setReset(checked === true)}>Unmount on close</CCheckbox>
        <CPopover title="Shipping draft" popupContainer={false} unmountOnClose={reset}
          content={<div style={{ display: "grid", gap: 4 }}><span>Draft text</span><CInput aria-label="Draft text" defaultValue="Use the side entrance" /></div>}>
          <CButton size="sm">Open shipping draft</CButton>
        </CPopover>
      </CSpace>
    </section>
  );
}
