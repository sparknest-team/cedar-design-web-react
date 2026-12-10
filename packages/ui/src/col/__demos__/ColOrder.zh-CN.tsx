import { useState } from "react";

export default function ColOrder() {
  const [reordered, setReordered] = useState(false);
  return (
    <section>
      <label><input type="checkbox" checked={reordered} onChange={event => setReordered(event.target.checked)} /> 调整偏移和顺序</label>
      <CRow gutter={0} role="group" aria-label="列顺序">
        <CCol span={8} order={0}><button type="button">查看摘要</button></CCol>
        <CCol span={8} offset={reordered ? 2 : 0} order={reordered ? -1 : 0}>
          <button type="button">批准交付</button>
        </CCol>
      </CRow>
    </section>
  );
}
