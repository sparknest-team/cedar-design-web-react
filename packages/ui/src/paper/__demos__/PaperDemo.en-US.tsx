import { useState } from "react";

export default function DeliverySummary() {
  const [bordered, setBordered] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <section>
      <CCheckbox checked={bordered} onValueChange={checked => setBordered(checked === true)}>Show border</CCheckbox>
      <CPaper bordered={bordered} elevation={2} radius="12" width="min(100%, 24rem)" ripple>
        <h3>Delivery summary</h3>
        <CButton size="sm" onClick={() => setCount(value => value + 1)}>Add parcel</CButton>
        <output>Parcels {count}</output>
      </CPaper>
    </section>
  );
}
