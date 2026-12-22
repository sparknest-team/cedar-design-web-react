import { useState } from "react";

export default function DeliveryCard() {
  const [open, setOpen] = useState(false);
  return <section>
    <CButton size="sm" onClick={() => setOpen(true)}>Edit delivery note</CButton>
    <CCard title="Delivery details" headingLevel={3} floating={open} onFloatingChange={setOpen}
      closeButtonAriaLabel="Close details"
      floatingContent={<div style={{ display: "grid", gap: 4 }}><span>Delivery note</span><CInput aria-label="Delivery note" defaultValue="Ring the bell" /></div>}>
      Scheduled for Friday
    </CCard>
  </section>;
}
