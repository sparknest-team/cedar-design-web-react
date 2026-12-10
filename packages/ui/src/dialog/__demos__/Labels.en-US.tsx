import { useState } from "react";

export default function Labels() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>Open Dialog</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="Title" unmountOnClose
        confirmButtonText="Confirm" cancelButtonText="Exit">
        <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
      </CDialog>
    </>
  );
}
