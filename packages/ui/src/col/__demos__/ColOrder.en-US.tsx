import { useState } from "react";

export default function ColOrder() {
  const [reordered, setReordered] = useState(false);
  return (
    <section>
      <CCheckbox checked={reordered} onValueChange={checked => setReordered(checked === true)}>Change offset and order</CCheckbox>
      <CRow gutter={0} role="group" aria-label="Column order">
        <CCol span={8} order={0}><CButton size="sm">Review summary</CButton></CCol>
        <CCol span={8} offset={reordered ? 2 : 0} order={reordered ? -1 : 0}>
          <CButton size="sm">Approve delivery</CButton>
        </CCol>
      </CRow>
    </section>
  );
}
