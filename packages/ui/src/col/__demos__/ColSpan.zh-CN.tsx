import { useState } from "react";

const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function ColSpan() {
  const [span, setSpan] = useState(8);
  const [offset, setOffset] = useState(4);
  const [rtl, setRtl] = useState(false);
  return (
    <section style={{ display: "grid", gap: 12 }}>
      <div>跨度 <CRadio.Group aria-label="跨度" editMode="direct" value={span}
        options={[4, 8, 12]} onValueChange={value => setSpan(Number(value))} /></div>
      <div>偏移 <CRadio.Group aria-label="偏移" editMode="direct" value={offset}
        options={[0, 4, 8]} onValueChange={value => setOffset(Number(value))} /></div>
      <label><input type="checkbox" checked={rtl} onChange={event => setRtl(event.target.checked)} /> 从右到左</label>
      <CRow gutter={12} dir={rtl ? "rtl" : "ltr"} role="group" aria-label="列偏移预览">
        <CCol span={span} offset={offset}><div style={tile}>{span} / +{offset}</div></CCol>
        <CCol span={4}><div style={tile}>4</div></CCol>
      </CRow>
    </section>
  );
}
