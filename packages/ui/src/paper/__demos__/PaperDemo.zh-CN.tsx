import { useState } from "react";

export default function DeliverySummary() {
  const [bordered, setBordered] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <section>
      <label><input type="checkbox" checked={bordered} onChange={event => setBordered(event.target.checked)} />显示边框</label>
      <CPaper bordered={bordered} elevation={2} radius="12" width="min(100%, 24rem)" ripple>
        <h3>配送摘要</h3>
        <button type="button" onClick={() => setCount(value => value + 1)}>添加包裹</button>
        <output>包裹数 {count}</output>
      </CPaper>
    </section>
  );
}
