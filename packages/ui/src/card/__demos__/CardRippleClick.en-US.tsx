import { useState } from "react";

export default function CardRippleClick() {
  const [clicks, setClicks] = useState(0);
  return (
    <CCard ripple title="Click this card" onClick={() => setClicks(value => value + 1)}>
      Clicks: <output aria-live="polite">{clicks}</output>
    </CCard>
  );
}
