import { useState } from "react";

export default function Padding() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CSpace><CButton onClick={() => setOpen(true)}>Open Dialog</CButton></CSpace>
      <CDialog open={open} onOpenChange={setOpen} title="no-padding" bodyStyle={{ padding: 0 }}>
        <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
      </CDialog>
    </>
  );
}
