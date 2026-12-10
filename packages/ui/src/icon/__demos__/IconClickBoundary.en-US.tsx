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
          Click inside the icon
        </CButton>
        {host && createPortal(
          <CButton size="sm" onClick={() => setOutsideClicks(count => count + 1)}>
            Click outside the icon
          </CButton>,
          host,
        )}
      </CIcon>
      <div ref={setHost} />
      <output>Icon clicks {iconClicks} · Outside clicks {outsideClicks}</output>
    </CSpace>
  );
}
