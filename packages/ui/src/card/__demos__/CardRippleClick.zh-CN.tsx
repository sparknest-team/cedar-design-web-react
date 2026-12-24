import { useState } from "react";

export default function CardRippleClick() {
  const [clicks, setClicks] = useState(0);
  return (
    <CCard ripple title="点击此卡片" onClick={() => setClicks(value => value + 1)}>
      点击次数：<output aria-live="polite">{clicks}</output>
    </CCard>
  );
}
