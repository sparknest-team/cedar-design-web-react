import { useState } from "react";

export default function ColOrder() {
  const [reordered, setReordered] = useState(false);
  return (
    <section>
      <label><input type="checkbox" checked={reordered} onChange={event => setReordered(event.target.checked)} /> Change offset and order</label>
      <CRow gutter={0} role="group" aria-label="Column order">
        <CCol span={8} order={0}><button type="button">Review summary</button></CCol>
        <CCol span={8} offset={reordered ? 2 : 0} order={reordered ? -1 : 0}>
          <button type="button">Approve delivery</button>
        </CCol>
      </CRow>
    </section>
  );
}
