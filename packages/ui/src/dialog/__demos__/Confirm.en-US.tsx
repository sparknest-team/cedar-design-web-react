import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function Confirm() {
  const [open, setOpen] = useState(false);
  async function confirm(danger: boolean) {
    const action = await CDialog.confirm(danger
      ? { title: "Dangerous Action", message: "This action cannot be undone. Continue?",
          confirmButtonText: "Delete", confirmButtonProps: { variant: "default", status: "danger" } }
      : { title: "Confirm Action", message: "Are you sure you want to continue?" });
    if (action) Message.info("Dialog action: " + action);
  }
  return (
    <>
      <CSpace>
        <CButton onClick={() => confirm(false)}>Confirm</CButton>
        <CButton status="danger" onClick={() => confirm(true)}>Delete</CButton>
        <CButton onClick={() => setOpen(true)}>Component Confirm</CButton>
      </CSpace>
      <CDialog open={open} onOpenChange={setOpen} status="warning" title="Confirm Action" message="Are you sure you want to continue?" />
    </>
  );
}
