import { useState } from "react";

export default function BasicDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton status="primary" onClick={() => setOpen(true)}>Open Drawer</CButton>
      <CDrawer open={open} onOpenChange={setOpen} title="Title" width={340} unmountOnClose>
        <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
      </CDrawer>
    </>
  );
}
