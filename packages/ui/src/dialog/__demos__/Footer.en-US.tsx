import { useState } from "react";

export default function Footer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>Open Custom Footer Dialog</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="Custom Slots"
        footer={({ close, cancel, confirm }) => (
          <CSpace>
            <CButton variant="text" onClick={() => close()}>Later</CButton>
            <CButton variant="outline" onClick={() => cancel()}>Cancel</CButton>
            <CButton status="primary" onClick={() => confirm()}>Continue</CButton>
          </CSpace>
        )}>
        Use the footer slot when the actions need different priorities or wording.
      </CDialog>
    </>
  );
}
