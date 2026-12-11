import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function DraftNotifications() {
  const [open, setOpen] = useState(false);
  return <section>
    <CButton onClick={() => Message.info({
      content: "Hover over this message to pause its timer", duration: 3000, pauseOnHover: true,
    })}>Try hover to pause</CButton>
    <CButton onClick={() => setOpen(true)}>Preview notification</CButton>
    <Message.Component open={open} onOpenChange={setOpen} popupContainer={false} overlay loading variant="standard"
      content="Previewing this draft" status="primary" duration={0} closable closeButtonAriaLabel="Dismiss notification" />
    <CButton onClick={() => Message.success({
      id: "draft-saved", content: "Draft saved", duration: 5000,
      closable: true, closeButtonAriaLabel: "Dismiss notification", resetOnUpdate: true,
    })}>Save draft</CButton>
  </section>;
}
