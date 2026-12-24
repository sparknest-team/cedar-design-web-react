import { useState } from "react";

export default function TriggerControlled() {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--c-sys-space-8)",
        padding: "calc(var(--c-sys-space-8) * 2) var(--c-sys-space-6)",
      }}
    >
      <CSpace>
        <CButton onClick={() => setOpen(true)}>Open externally</CButton>
        <CButton variant="outline" onClick={() => setOpen(false)}>
          Close externally
        </CButton>
      </CSpace>
      <CTrigger
        open={open}
        onOpenChange={setOpen}
        trigger="click"
        placement="bottom-start"
        popupOffset={10}
        popupTranslate={[16, 0]}
        content={
          <div
            style={{
              padding: "var(--c-sys-space-5) var(--c-sys-space-6)",
              color: "var(--c-sys-color-content-primary)",
              background: "var(--c-sys-color-surface-overlay)",
              border: "1px solid var(--c-sys-color-border-default)",
              borderRadius: "var(--c-sys-radius-sm)",
            }}
          >
            open = {String(open)}
          </div>
        }
      >
        <CButton variant="text">Controlled trigger</CButton>
      </CTrigger>
    </div>
  );
}
