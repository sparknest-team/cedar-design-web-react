import { useState } from "react";

export default function DeliverySummary() {
  const [bordered, setBordered] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <section>
      <CCheckbox checked={bordered} onValueChange={checked => setBordered(checked === true)}>显示边框</CCheckbox>
      <CPaper bordered={bordered} elevation={2} radius="12" width="min(100%, 24rem)" ripple>
        <h3>配送摘要</h3>
        <CButton size="sm" onClick={() => setCount(value => value + 1)}>添加包裹</CButton>
        <output>包裹数 {count}</output>
      </CPaper>
    </section>
  );
}
