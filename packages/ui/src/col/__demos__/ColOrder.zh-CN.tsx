import { useState } from "react";

export default function ColOrder() {
  const [reordered, setReordered] = useState(false);
  return (
    <section>
      <CCheckbox checked={reordered} onValueChange={checked => setReordered(checked === true)}>调整偏移和顺序</CCheckbox>
      <CRow gutter={0} role="group" aria-label="列顺序">
        <CCol span={8} order={0}><CButton size="sm">查看摘要</CButton></CCol>
        <CCol span={8} offset={reordered ? 2 : 0} order={reordered ? -1 : 0}>
          <CButton size="sm">批准交付</CButton>
        </CCol>
      </CRow>
    </section>
  );
}
