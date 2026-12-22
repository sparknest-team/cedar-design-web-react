import { useState } from "react";

export default function DeliveryDetails() {
  const [plain, setPlain] = useState(false);
  return (
    <section>
      <CCheckbox checked={plain} onValueChange={checked => setPlain(checked === true)}>
        使用普通布局
      </CCheckbox>
      <CRow div={plain} gutter={[{ xs: 8, md: 24 }, 12]}>
        <CCol span={24} md={8}>
          <div style={{ display: "grid", gap: 4 }}>
            <span>取件人</span>
            <CInput aria-label="取件人" />
          </div>
        </CCol>
        <CCol span={24} md={16}>
          <div style={{ display: "grid", gap: 4 }}>
            <span>配送备注</span>
            <CInput aria-label="配送备注" />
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
          <CCol order={0} md={{order: 1}}><CPaper bordered>订单信息</CPaper></CCol>
          <CCol order={1} md={{order: 0}}><CPaper bordered>配送状态</CPaper></CCol>
        </CRow>
      </CConfigProvider>
    </section>
  );
}
