import { useState } from "react";

export default function QuickNote() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  return (
    <CPopover open={open} onOpenChange={setOpen} title="Quick note" content={
      <CSpace direction="column">
        <CInput value={draft} onValueChange={value => setDraft(value ?? "")}
          placeholder="Reopen to see the retained draft." />
        <CButton status="primary" onClick={() => setOpen(false)}>Done</CButton>
      </CSpace>
    }>
      <CButton>Edit notes</CButton>
    </CPopover>
  );
}
