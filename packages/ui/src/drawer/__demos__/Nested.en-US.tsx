import { useState } from "react";

export default function Nested() {
  const [open, setOpen] = useState(false);
  const [nested, setNested] = useState(false);
  return (
    <>
      <CButton status="primary" onClick={() => setOpen(true)}>Open Drawer</CButton>
      <CDrawer open={open} onOpenChange={setOpen} title="Title" width={500} unmountOnClose>
        <div style={{ marginBottom: 20 }}>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
        <CButton status="primary" onClick={() => setNested(true)}>Open Nested Drawer</CButton>
      </CDrawer>
      <CDrawer open={nested} onOpenChange={setNested} title="Title" unmountOnClose>
        <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
      </CDrawer>
    </>
  );
}
