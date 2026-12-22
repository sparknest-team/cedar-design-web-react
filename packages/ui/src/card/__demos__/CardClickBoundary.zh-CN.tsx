import { useState } from "react";
import { createPortal } from "react-dom";

export default function CardClickBoundary() {
  const [externalHost, setExternalHost] = useState<HTMLDivElement | null>(null);
  const [cardClicks, setCardClicks] = useState(0);
  const [outsideClicks, setOutsideClicks] = useState(0);

  return (
    <section>
      <CCard title="配送详情" headingLevel={3} onClick={() => setCardClicks(count => count + 1)}>
        <CButton size="sm">点击卡片内按钮</CButton>
        {externalHost && createPortal(
          <CButton size="sm" onClick={() => setOutsideClicks(count => count + 1)}>
            点击卡片外按钮
          </CButton>,
          externalHost,
        )}
      </CCard>
      <div ref={setExternalHost} style={{ marginBlock: 12 }} />
      <output>卡片点击次数 {cardClicks} · 外部点击次数 {outsideClicks}</output>
    </section>
  );
}
