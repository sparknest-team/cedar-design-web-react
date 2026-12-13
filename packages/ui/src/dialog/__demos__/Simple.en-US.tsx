import { useState } from "react";

export default function Simple() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>Open Simple Dialog</CButton>
      <CDialog open={open} onOpenChange={setOpen} simple status="info" title="Simple Dialog"
        message="A compact dialog for short and focused information." />
    </>
  );
}
