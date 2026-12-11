import { useState } from "react";

export default function TriggerReferenceResize() {
  const [wide, setWide] = useState(false);
  const [updates, setUpdates] = useState(0);

  return (
    <CSpace direction="column" size={8}>
      <div>
        <CButton size="sm" variant="outline" onClick={() => setWide((value) => !value)}>
          Change reference width
        </CButton>
      </div>
      <p style={{ margin: 0 }}><output>Reference size notifications {updates}</output></p>
      <div style={{ position: "relative", paddingBlockEnd: 64 }}>
        <CTrigger
          open
          trigger="manual"
          popupContainer={false}
          placement="bottom-start"
          autoFitPopupWidth
          onResize={() => setUpdates((count) => count + 1)}
          content="Pickup at the west gate"
        >
          <CButton style={{ width: wide ? 208 : 144 }}>Warehouse gate</CButton>
        </CTrigger>
      </div>
    </CSpace>
  );
}
