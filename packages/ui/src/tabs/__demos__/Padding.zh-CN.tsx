import { useState } from "react";

export default function Padding() {
  const [flush, setFlush] = useState(true);
  return (
    <section>
      <CCheckbox checked={flush} onValueChange={checked => setFlush(checked === true)}>移除正文内边距</CCheckbox>
      <CTabs tabListAriaLabel="配送进度" itemStyle={flush ? { padding: 0 } : { padding: 16 }}>
        <CTabs.TabPane name="overview" title="概览"><p style={{ margin: 0 }}>订单已确认。</p></CTabs.TabPane>
        <CTabs.TabPane name="tracking" title="物流"><p style={{ margin: 0 }}>包裹已从仓库发出。</p></CTabs.TabPane>
      </CTabs>
    </section>
  );
}
