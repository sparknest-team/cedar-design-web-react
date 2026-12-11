import { useState } from "react";

export default function HoverStyleOverrides() {
  const [wide, setWide] = useState(false);

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CButton size="sm" aria-pressed={wide} onClick={() => setWide(value => !value)}>
        Use a wider base inset
      </CButton>
      <CHover value={{ padding: "16px", paddingLeft: "28px" }}>
        {ref => (
          <div ref={ref} style={{ display: "inline-block", border: "1px solid currentColor", paddingTop: 4, paddingLeft: wide ? 20 : 12 }}>
            Delivery preview spacing
          </div>
        )}
      </CHover>
    </CSpace>
  );
}
