import { useState } from "react";

export default function Padding() {
  const [flush, setFlush] = useState(true);
  return (
    <section>
      <CCheckbox checked={flush} onValueChange={checked => setFlush(checked === true)}>Remove panel padding</CCheckbox>
      <CTabs tabListAriaLabel="Delivery progress" itemStyle={flush ? { padding: 0 } : { padding: 16 }}>
        <CTabs.TabPane name="overview" title="Overview"><p style={{ margin: 0 }}>The order is confirmed.</p></CTabs.TabPane>
        <CTabs.TabPane name="tracking" title="Tracking"><p style={{ margin: 0 }}>The parcel has left the warehouse.</p></CTabs.TabPane>
      </CTabs>
    </section>
  );
}
