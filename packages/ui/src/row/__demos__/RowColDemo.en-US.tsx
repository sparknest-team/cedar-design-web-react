import { useState } from "react";

export default function DeliveryDetails() {
  const [plain, setPlain] = useState(false);
  return (
    <section>
      <CCheckbox checked={plain} onValueChange={checked => setPlain(checked === true)}>
        Use plain layout
      </CCheckbox>
      <CRow div={plain} gutter={[{ xs: 8, md: 24 }, 12]}>
        <CCol span={24} md={8}>
          <div style={{ display: "grid", gap: 4 }}>
            <span>Recipient</span>
            <CInput aria-label="Recipient" />
          </div>
        </CCol>
        <CCol span={24} md={16}>
          <div style={{ display: "grid", gap: 4 }}>
            <span>Delivery notes</span>
            <CInput aria-label="Delivery notes" />
          </div>
        </CCol>
      </CRow>
      <CConfigProvider prefixCls="dispatch">
        <style>{`
          .dispatch-row { display: flex; }
          .dispatch-col--order { order: var(--dispatch-col-order); }
          @media (min-width: 768px) { .dispatch-col--order-md { order: var(--dispatch-col-order-md); } }
          .dispatch-paper--bordered { border: 1px solid currentColor; padding: .5em; }
        `}</style>
        <CRow gutter={8}>
          <CCol order={0} md={{order: 1}}><CPaper bordered>Order details</CPaper></CCol>
          <CCol order={1} md={{order: 0}}><CPaper bordered>Delivery status</CPaper></CCol>
        </CRow>
      </CConfigProvider>
    </section>
  );
}
