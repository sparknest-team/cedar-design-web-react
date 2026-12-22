import { useState } from "react";

export default function DeliveryCard() {
  const [open, setOpen] = useState(false);
  return <section>
    <CButton size="sm" onClick={() => setOpen(true)}>编辑配送备注</CButton>
    <CCard title="配送详情" headingLevel={3} floating={open} onFloatingChange={setOpen}
      closeButtonAriaLabel="关闭详情"
      floatingContent={<div style={{ display: "grid", gap: 4 }}><span>配送备注</span><CInput aria-label="配送备注" defaultValue="请按门铃" /></div>}>
      预计周五送达
    </CCard>
  </section>;
}
