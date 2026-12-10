import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>Open Dialog</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="Dialog Title" message="This is a basic component dialog."
        onConfirm={() => Message.success("Confirmed")} onCancel={() => Message.info("Cancelled")} />
    </>
  );
}
