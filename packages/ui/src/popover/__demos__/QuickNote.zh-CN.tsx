import { useState } from "react";

export default function QuickNote() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  return (
    <CPopover open={open} onOpenChange={setOpen} title="快速备注" content={
      <CSpace direction="column">
        <CInput value={draft} onValueChange={value => setDraft(value ?? "")}
          placeholder="关闭后再次打开，草稿仍会保留" />
        <CButton status="primary" onClick={() => setOpen(false)}>完成</CButton>
      </CSpace>
    }>
      <CButton>编辑备注</CButton>
    </CPopover>
  );
}
