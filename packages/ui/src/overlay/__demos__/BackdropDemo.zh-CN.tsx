import { useState } from "react";

export default function BackdropDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton status="primary" onClick={() => setOpen(true)}>打开背景层</CButton>
      <COverlay open={open} onOpenChange={setOpen}>
        <div style={{ padding: 24, lineHeight: "normal", background: "var(--c-sys-color-surface-default)", borderRadius: "var(--c-border-radius-md)" }}>
          背景层内容
        </div>
      </COverlay>
    </>
  );
}
