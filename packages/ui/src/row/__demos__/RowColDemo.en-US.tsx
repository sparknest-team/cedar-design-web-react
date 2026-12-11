import { useState } from "react";

export default function DeliveryDetails() {
  const [plain, setPlain] = useState(false);
  return (
    <section>
      <label>
        <input type="checkbox" checked={plain} onChange={event => setPlain(event.target.checked)} />
        Use plain layout
      </label>
      <CRow div={plain} gutter={[{ xs: 8, md: 24 }, 12]}>
        <CCol span={24} md={8}>
          <label>Recipient<input /></label>
        </CCol>
        <CCol span={24} md={16}>
          <label>Delivery notes<input /></label>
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
