import { useState } from "react";

export default function Simple() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>打开简洁对话框</CButton>
      <CDialog open={open} onOpenChange={setOpen} simple status="info" title="简洁对话框"
        message="简洁对话框适合展示简短而集中的信息。" />
    </>
  );
}
