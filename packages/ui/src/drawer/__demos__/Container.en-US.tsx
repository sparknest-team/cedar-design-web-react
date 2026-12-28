import { useState } from "react";

export default function Container() {
  const [open, setOpen] = useState(false);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <div ref={setHost} style={{ width: "100%", height: 300, backgroundColor: "var(--c-sys-color-surface-default)",
        position: "relative", overflow: "hidden", lineHeight: "300px", textAlign: "center" }}>
        <CButton status="primary" onClick={() => setOpen(true)}>Open Drawer</CButton>
      </div>
      {host && <CDrawer open={open} onOpenChange={setOpen} title="Title" popupContainer={host}>
        <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
      </CDrawer>}
    </>
  );
}
