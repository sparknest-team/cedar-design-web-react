import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageInline() {
  const [open, setOpen] = useState(false);
  return <>
    <CButton status="primary" onClick={() => setOpen(true)}>Open Message</CButton>
    <Message.Component open={open} onOpenChange={setOpen} status="success" position="center" closable duration={0}
      action={<CButton size="sm" variant="text" onClick={() => setOpen(false)}>Close</CButton>}>
      Declarative message
    </Message.Component>
  </>;
}
