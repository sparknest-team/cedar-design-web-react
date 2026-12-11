import { useState } from "react";
import { createPortal } from "react-dom";

export default function IconClickBoundary() {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [iconClicks, setIconClicks] = useState(0);
  const [outsideClicks, setOutsideClicks] = useState(0);

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CIcon style={{ display: "contents" }} onClick={() => setIconClicks(count => count + 1)}>
        <CButton size="sm" icon={<CIconCheckCircle />}>
          点击图标内按钮
        </CButton>
        {host && createPortal(
          <CButton size="sm" onClick={() => setOutsideClicks(count => count + 1)}>
            点击图标外按钮
          </CButton>,
          host,
        )}
      </CIcon>
      <div ref={setHost} />
      <output>图标内点击次数 {iconClicks} · 图标外点击次数 {outsideClicks}</output>
    </CSpace>
  );
}
