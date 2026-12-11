import { useState } from "react";

const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowLayout() {
  const [wrap, setWrap] = useState(true);
  const [gutter, setGutter] = useState(true);
  const [alignEnd, setAlignEnd] = useState(false);
  return (
    <section>
      <label><input type="checkbox" checked={wrap} onChange={event => setWrap(event.target.checked)} /> 允许换行</label>
      <label><input type="checkbox" checked={gutter} onChange={event => setGutter(event.target.checked)} /> 使用间距</label>
      <label><input type="checkbox" checked={alignEnd} onChange={event => setAlignEnd(event.target.checked)} /> 底边对齐</label>
      <div style={{ overflowX: "auto", padding: 12 }}>
        <CRow wrap={wrap} gutter={gutter ? [20, 12] : 0} align={alignEnd ? "end" : "start"}
          role="group" aria-label="布局对照" style={{ minHeight: 124 }}>
          <CCol span={10}><div style={tile}>接收</div></CCol>
          <CCol span={10}><div style={{ ...tile, minHeight: 64 }}>核对</div></CCol>
          <CCol span={10}><div style={tile}>上架</div></CCol>
        </CRow>
      </div>
    </section>
  );
}
