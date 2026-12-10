import { useState } from "react";

export default function ReadingPanes() {
  const [size, setSize] = useState<number | string>("180px");
  const [rtl, setRtl] = useState(false);
  return (
    <div>
      <label><input type="checkbox" checked={rtl} onChange={event => setRtl(event.target.checked)} /> RTL</label>
      <CSplit dir={rtl ? "rtl" : "ltr"} size={size} onSizeChange={setSize} min="100px" max="75%"
        ariaLabel="目录栏宽度" style={{ height: 120 }}
        first={<nav aria-label="目录">目录</nav>}
        second={<article>第一章</article>}
      />
      <output>目录栏宽度 {size}</output>
    </div>
  );
}
