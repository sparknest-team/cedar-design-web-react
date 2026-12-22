import { useState } from "react";

const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowLayout() {
  const [wrap, setWrap] = useState(true);
  const [gutter, setGutter] = useState(true);
  const [alignEnd, setAlignEnd] = useState(false);
  return (
    <section>
      <CSpace wrap size={12}>
        <CCheckbox checked={wrap} onValueChange={checked => setWrap(checked === true)}>Allow wrapping</CCheckbox>
        <CCheckbox checked={gutter} onValueChange={checked => setGutter(checked === true)}>Use gutters</CCheckbox>
        <CCheckbox checked={alignEnd} onValueChange={checked => setAlignEnd(checked === true)}>Align along the bottom</CCheckbox>
      </CSpace>
      <div style={{ overflowX: "auto", padding: 12 }}>
        <CRow wrap={wrap} gutter={gutter ? [20, 12] : 0} align={alignEnd ? "end" : "start"}
          role="group" aria-label="Layout comparison" style={{ minHeight: 124 }}>
          <CCol span={10}><div style={tile}>Receive</div></CCol>
          <CCol span={10}><div style={{ ...tile, minHeight: 64 }}>Inspect</div></CCol>
          <CCol span={10}><div style={tile}>Store</div></CCol>
        </CRow>
      </div>
    </section>
  );
}
